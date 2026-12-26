<?php
/**
 * The account screen's server side: profile, email, password, other devices,
 * data export and account deletion. App users never see wp-admin (see
 * keep_app_users_out_of_admin()), so everything they'd normally do on the
 * Profile page has to be possible here, or they're stuck.
 *
 * @package StarterApp
 */

namespace StarterApp;

defined( 'ABSPATH' ) || exit;

const EMAIL_CHANGE_META = '_starter_app_pending_email';

add_action( 'rest_api_init', __NAMESPACE__ . '\\register_account_routes' );
add_filter( 'wp_privacy_personal_data_exporters', __NAMESPACE__ . '\\register_exporter' );
add_filter( 'wp_privacy_personal_data_erasers', __NAMESPACE__ . '\\register_eraser' );

/**
 * REST routes under /account. All need a signed-in user and act only on that user.
 */
function register_account_routes() {
	$signed_in = static function () {
		return is_user_logged_in();
	};
	$password  = array(
		'type'     => 'string',
		'required' => true,
	);

	register_rest_route(
		REST_NS,
		'/account',
		array(
			array(
				'methods'             => \WP_REST_Server::READABLE,
				'callback'            => __NAMESPACE__ . '\\get_account',
				'permission_callback' => $signed_in,
			),
			array(
				'methods'             => \WP_REST_Server::EDITABLE,
				'callback'            => __NAMESPACE__ . '\\update_profile',
				'permission_callback' => $signed_in,
				'args'                => array(
					'display_name' => array(
						'type'              => 'string',
						'minLength'         => 1,
						'maxLength'         => 100,
						'required'          => true,
						'sanitize_callback' => 'sanitize_text_field',
					),
				),
			),
			array(
				'methods'             => \WP_REST_Server::DELETABLE,
				'callback'            => __NAMESPACE__ . '\\delete_account',
				'permission_callback' => $signed_in,
				'args'                => array( 'password' => $password ),
			),
		)
	);

	register_rest_route(
		REST_NS,
		'/account/email',
		array(
			'methods'             => \WP_REST_Server::CREATABLE,
			'callback'            => __NAMESPACE__ . '\\request_email_change',
			'permission_callback' => $signed_in,
			'args'                => array(
				'email'    => array(
					'type'     => 'string',
					'format'   => 'email',
					'required' => true,
				),
				'password' => $password,
			),
		)
	);

	register_rest_route(
		REST_NS,
		'/account/password',
		array(
			'methods'             => \WP_REST_Server::CREATABLE,
			'callback'            => __NAMESPACE__ . '\\change_password',
			'permission_callback' => $signed_in,
			'args'                => array(
				'password'     => $password,
				'new_password' => array(
					'type'      => 'string',
					'minLength' => 8,
					'required'  => true,
				),
			),
		)
	);

	register_rest_route(
		REST_NS,
		'/account/sessions',
		array(
			'methods'             => \WP_REST_Server::DELETABLE,
			'callback'            => __NAMESPACE__ . '\\sign_out_other_devices',
			'permission_callback' => $signed_in,
		)
	);

	register_rest_route(
		REST_NS,
		'/account/export',
		array(
			'methods'             => \WP_REST_Server::READABLE,
			'callback'            => __NAMESPACE__ . '\\export_account',
			'permission_callback' => $signed_in,
		)
	);
}

/**
 * Checks the current password before any change that could lock someone out or
 * hand over the account (email, password, deletion). A stolen, still-open session
 * alone isn't enough.
 *
 * @param string $password The password the person typed.
 * @return true|\WP_Error
 */
function verify_password( $password ) {
	// Read the user fresh: the password hash may have just changed in this request.
	$user = get_userdata( get_current_user_id() );
	if ( ! wp_check_password( $password, $user->user_pass, $user->ID ) ) {
		return new \WP_Error( 'starter_app_wrong_password', __( 'Your current password is not correct.', 'starter-app' ), array( 'status' => 403 ) );
	}
	return true;
}

/**
 * GET /account
 */
function get_account() {
	// Read fresh, not wp_get_current_user(): that copy is stale right after an update.
	$user    = get_userdata( get_current_user_id() );
	$pending = get_user_meta( $user->ID, EMAIL_CHANGE_META, true );
	return rest_ensure_response(
		array(
			'username'      => $user->user_login,
			'display_name'  => $user->display_name,
			'email'         => $user->user_email,
			'pending_email' => is_array( $pending ) && $pending['expires'] > time() ? $pending['email'] : '',
			'can_delete'    => is_app_user( $user ),
		)
	);
}

/**
 * PATCH /account: the name shown in the app.
 *
 * @param \WP_REST_Request $request Request.
 */
function update_profile( $request ) {
	$name = trim( $request['display_name'] );
	if ( '' === $name ) {
		return new \WP_Error( 'starter_app_bad_name', __( 'Please enter a name.', 'starter-app' ), array( 'status' => 400 ) );
	}
	$result = wp_update_user(
		array(
			'ID'           => get_current_user_id(),
			'display_name' => $name,
		)
	);
	return is_wp_error( $result ) ? $result : get_account();
}

/**
 * POST /account/email. The change only happens once the person clicks a link sent
 * to the new address. A typo can't lock them out of password resets, and someone
 * else can't quietly move the account to their own email.
 *
 * @param \WP_REST_Request $request Request.
 */
function request_email_change( $request ) {
	$check = verify_password( $request['password'] );
	if ( is_wp_error( $check ) ) {
		return $check;
	}
	$user  = wp_get_current_user();
	$email = sanitize_email( $request['email'] );
	if ( ! is_email( $email ) ) {
		return new \WP_Error( 'starter_app_bad_email', __( 'That email address is not valid.', 'starter-app' ), array( 'status' => 400 ) );
	}
	if ( strtolower( $email ) === strtolower( $user->user_email ) ) {
		return new \WP_Error( 'starter_app_same_email', __( 'That is already your email address.', 'starter-app' ), array( 'status' => 400 ) );
	}
	$owner = email_exists( $email );
	if ( $owner && (int) $owner !== $user->ID ) {
		return new \WP_Error( 'starter_app_email_taken', __( 'Another account already uses that email address.', 'starter-app' ), array( 'status' => 400 ) );
	}

	$key = wp_generate_password( 32, false );
	update_user_meta(
		$user->ID,
		EMAIL_CHANGE_META,
		array(
			'email'   => $email,
			'hash'    => wp_hash( $key ),
			'expires' => time() + DAY_IN_SECONDS,
		)
	);

	$link = add_query_arg( 'confirm_email', $key, home_url( '/app/' ) );
	/* translators: 1: site name, 2: confirmation link. */
	$body = sprintf( __( "Someone asked to change the email address for your %1\$s account to this address.\n\nTo confirm, open this link while signed in:\n%2\$s\n\nThe link works for 24 hours. If this wasn't you, ignore this email.", 'starter-app' ), wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ), $link );
	if ( ! wp_mail( $email, __( 'Confirm your new email address', 'starter-app' ), $body ) ) {
		delete_user_meta( $user->ID, EMAIL_CHANGE_META );
		return new \WP_Error( 'starter_app_mail_failed', __( 'The confirmation email could not be sent. Please try again later.', 'starter-app' ), array( 'status' => 500 ) );
	}
	return get_account();
}

/**
 * Applies a pending email change when the person opens the link from the email.
 * Called by serve() for /app/?confirm_email=KEY, after sign-in.
 *
 * @param int    $user_id User.
 * @param string $key     Key from the link.
 * @return true|\WP_Error
 */
function confirm_email_change( $user_id, $key ) {
	$pending = get_user_meta( $user_id, EMAIL_CHANGE_META, true );
	if ( ! is_array( $pending ) || $pending['expires'] < time() || ! hash_equals( $pending['hash'], wp_hash( $key ) ) ) {
		return new \WP_Error( 'starter_app_bad_link', __( 'That confirmation link is invalid or has expired. Ask for a new one from Account.', 'starter-app' ) );
	}
	if ( email_exists( $pending['email'] ) ) {
		delete_user_meta( $user_id, EMAIL_CHANGE_META );
		return new \WP_Error( 'starter_app_email_taken', __( 'Another account already uses that email address.', 'starter-app' ) );
	}
	// wp_update_user() also emails the old address that the email changed.
	$result = wp_update_user(
		array(
			'ID'         => $user_id,
			'user_email' => $pending['email'],
		)
	);
	delete_user_meta( $user_id, EMAIL_CHANGE_META );
	return is_wp_error( $result ) ? $result : true;
}

/**
 * POST /account/password. Signs this device back in with the new password and
 * signs out every other device, in case the old password leaked.
 *
 * @param \WP_REST_Request $request Request.
 */
function change_password( $request ) {
	$check = verify_password( $request['password'] );
	if ( is_wp_error( $check ) ) {
		return $check;
	}
	$user_id = get_current_user_id();

	// wp_update_user() replaces this device's login cookie. Note the new session,
	// so it survives when the others are signed out.
	$token   = '';
	$capture = static function ( $cookie, $expire, $expiration, $uid, $scheme, $new_token ) use ( &$token ) {
		$token = $new_token;
	};
	add_action( 'set_logged_in_cookie', $capture, 10, 6 );
	// Also emails the person that their password changed.
	$result = wp_update_user(
		array(
			'ID'        => $user_id,
			'user_pass' => $request['new_password'],
		)
	);
	remove_action( 'set_logged_in_cookie', $capture, 10 );
	if ( is_wp_error( $result ) ) {
		return $result;
	}

	$sessions = \WP_Session_Tokens::get_instance( $user_id );
	if ( $token ) {
		$sessions->destroy_others( $token );
	} else {
		$sessions->destroy_all();
	}
	// The page's REST nonce belonged to the old session, so the app reloads.
	return rest_ensure_response( array( 'reload' => true ) );
}

/**
 * DELETE /account/sessions: sign out everywhere except here.
 */
function sign_out_other_devices() {
	\WP_Session_Tokens::get_instance( get_current_user_id() )->destroy_others( wp_get_session_token() );
	return new \WP_REST_Response( null, 204 );
}

/**
 * Everything the app stores about one person, used by the download and by
 * WordPress's own privacy export tool.
 *
 * @param \WP_User $user User.
 * @return array
 */
function account_data( $user ) {
	$posts = get_posts(
		array(
			'post_type'     => POST_TYPE,
			'author'        => $user->ID,
			'post_status'   => 'any',
			'numberposts'   => -1,
			'no_found_rows' => true,
		)
	);
	return array(
		'account' => array(
			'username'     => $user->user_login,
			'display_name' => $user->display_name,
			'email'        => $user->user_email,
			'registered'   => mysql_to_rfc3339( $user->user_registered ),
		),
		'books'   => array_map( __NAMESPACE__ . '\\to_response', $posts ),
	);
}

/**
 * GET /account/export: the person's data as JSON, which the app saves as a file.
 */
function export_account() {
	return rest_ensure_response( array( 'exported_at' => gmdate( 'c' ) ) + account_data( get_userdata( get_current_user_id() ) ) );
}

/**
 * DELETE /account. Only app users can delete themselves here. Staff accounts can
 * own site content, so they're handled in wp-admin by another administrator.
 *
 * @param \WP_REST_Request $request Request.
 */
function delete_account( $request ) {
	$user = wp_get_current_user();
	if ( ! is_app_user( $user ) ) {
		return new \WP_Error( 'starter_app_staff_account', __( 'Site staff accounts are managed in the WordPress dashboard.', 'starter-app' ), array( 'status' => 403 ) );
	}
	$check = verify_password( $request['password'] );
	if ( is_wp_error( $check ) ) {
		return $check;
	}

	require_once ABSPATH . 'wp-admin/includes/user.php';
	// Books are deleted along with the user: the post type supports 'author', so
	// wp_delete_user() removes them when no one is named to take them over.
	\WP_Session_Tokens::get_instance( $user->ID )->destroy_all();
	if ( ! wp_delete_user( $user->ID ) ) {
		return new \WP_Error( 'starter_app_delete_failed', __( 'Your account could not be deleted. Please contact the site owner.', 'starter-app' ), array( 'status' => 500 ) );
	}
	wp_clear_auth_cookie();
	return new \WP_REST_Response( null, 204 );
}

/**
 * Adds the app's data to Tools → Export Personal Data, so site owners can answer
 * data requests (GDPR and similar) the standard WordPress way.
 *
 * @param array $exporters Registered exporters.
 * @return array
 */
function register_exporter( $exporters ) {
	$exporters['starter-app'] = array(
		'exporter_friendly_name' => __( 'Reading Log', 'starter-app' ),
		'callback'               => __NAMESPACE__ . '\\privacy_export',
	);
	return $exporters;
}

/**
 * Privacy exporter callback: one item per book.
 *
 * @param string $email Email address of the person.
 * @return array
 */
function privacy_export( $email ) {
	$user  = get_user_by( 'email', $email );
	$items = array();
	if ( $user ) {
		foreach ( account_data( $user )['books'] as $book ) {
			$items[] = array(
				'group_id'    => 'starter-app-books',
				'group_label' => __( 'Reading Log books', 'starter-app' ),
				'item_id'     => 'book-' . $book['id'],
				'data'        => array(
					array( 'name' => __( 'Title', 'starter-app' ), 'value' => $book['title'] ),
					array( 'name' => __( 'Author', 'starter-app' ), 'value' => $book['author'] ),
					array( 'name' => __( 'Status', 'starter-app' ), 'value' => $book['status'] ),
					array( 'name' => __( 'Rating', 'starter-app' ), 'value' => (string) $book['rating'] ),
					array( 'name' => __( 'Notes', 'starter-app' ), 'value' => $book['note'] ),
				),
			);
		}
	}
	return array(
		'data' => $items,
		'done' => true,
	);
}

/**
 * Adds the app's data to Tools → Erase Personal Data.
 *
 * @param array $erasers Registered erasers.
 * @return array
 */
function register_eraser( $erasers ) {
	$erasers['starter-app'] = array(
		'eraser_friendly_name' => __( 'Reading Log', 'starter-app' ),
		'callback'             => __NAMESPACE__ . '\\privacy_erase',
	);
	return $erasers;
}

/**
 * Privacy eraser callback: deletes the person's books.
 *
 * @param string $email Email address of the person.
 * @return array
 */
function privacy_erase( $email ) {
	$user    = get_user_by( 'email', $email );
	$removed = 0;
	if ( $user ) {
		$ids = get_posts(
			array(
				'post_type'   => POST_TYPE,
				'author'      => $user->ID,
				'post_status' => 'any',
				'numberposts' => -1,
				'fields'      => 'ids',
			)
		);
		foreach ( $ids as $id ) {
			$removed += wp_delete_post( $id, true ) ? 1 : 0;
		}
	}
	return array(
		'items_removed'  => $removed,
		'items_retained' => false,
		'messages'       => array(),
		'done'           => true,
	);
}
