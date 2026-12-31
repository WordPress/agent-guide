<?php
/**
 * Plugin Name:       Starter App
 * Description:       A minimal app powered by WordPress: a private reading log per person with its own account screen, a REST API, and an installable PWA at /app/.
 * Version:           0.3.2
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * License:           GPL-2.0-or-later
 * Text Domain:       starter-app
 *
 * @package StarterApp
 */

namespace StarterApp;

defined( 'ABSPATH' ) || exit;

// VERSION also names the service worker cache (see assets/sw.js), so bumping it
// makes every installed device drop its old cached files.
const VERSION    = '0.3.2';
const DB_VERSION = 2;
const REST_NS    = 'starter-app/v1';
const POST_TYPE  = 'starter_app_book';
const STATUSES   = array( 'want', 'reading', 'finished' );
const ID_PATTERN = '[a-f0-9-]{36}';

// Who counts as site staff. Anyone without this capability is an app user: they sign in
// to /app/ and never see wp-admin. New sign-ups get the Subscriber role, so they're app users.
const STAFF_CAP = 'edit_posts';

// The account screen: profile, email, password, devices, export, delete.
require_once __DIR__ . '/includes/account.php';

register_activation_hook( __FILE__, __NAMESPACE__ . '\\activate' );
register_deactivation_hook( __FILE__, 'flush_rewrite_rules' );

add_action( 'plugins_loaded', __NAMESPACE__ . '\\maybe_upgrade' );
add_action( 'init', __NAMESPACE__ . '\\register' );
add_action( 'rest_api_init', __NAMESPACE__ . '\\register_routes' );
add_filter( 'query_vars', __NAMESPACE__ . '\\query_vars' );
add_action( 'template_redirect', __NAMESPACE__ . '\\serve' );
add_filter( 'login_redirect', __NAMESPACE__ . '\\login_redirect', 10, 3 );
add_action( 'admin_init', __NAMESPACE__ . '\\keep_app_users_out_of_admin' );
add_filter( 'show_admin_bar', __NAMESPACE__ . '\\show_admin_bar' );
add_filter( 'redirect_canonical', __NAMESPACE__ . '\\no_canonical_redirect' );

/**
 * Stops WordPress adding a trailing slash to /app/sw.js and /app/manifest.webmanifest.
 * Browsers refuse to register a service worker through a redirect, so without this
 * the app can't work offline or be installed (and no error appears in the app).
 *
 * @param string|false $redirect_url Where WordPress wants to redirect.
 * @return string|false
 */
function no_canonical_redirect( $redirect_url ) {
	return get_query_var( 'starter_app' ) ? false : $redirect_url;
}

/**
 * Is this user an app user (not site staff)?
 *
 * @param \WP_User|null $user User, or null for the current user.
 * @return bool
 */
function is_app_user( $user = null ) {
	$user = $user ? $user : wp_get_current_user();
	return $user->exists() && ! $user->has_cap( STAFF_CAP );
}

/**
 * After signing in, app users always land in the app, whatever page they started from.
 *
 * @param string                   $redirect_to Where WordPress would send them.
 * @param string                   $requested   The redirect_to the login form asked for.
 * @param \WP_User|\WP_Error|mixed $user        The user who signed in, or an error.
 * @return string
 */
function login_redirect( $redirect_to, $requested, $user ) {
	if ( $user instanceof \WP_User && is_app_user( $user ) ) {
		return home_url( '/app/' );
	}
	return $redirect_to;
}

/**
 * App users who open wp-admin are sent back to the app. admin-ajax.php and
 * admin-post.php still work, because plugins and forms rely on them.
 */
function keep_app_users_out_of_admin() {
	if ( wp_doing_ajax() || 'admin-post.php' === $GLOBALS['pagenow'] || ! is_app_user() ) {
		return;
	}
	wp_safe_redirect( home_url( '/app/' ) );
	exit;
}

/**
 * No WordPress toolbar for app users on the public site either.
 *
 * @param bool $show Whether to show the toolbar.
 * @return bool
 */
function show_admin_bar( $show ) {
	return is_app_user() ? false : $show;
}

/**
 * Data storage and the /app/ URLs.
 */
function register() {
	// Private per-user records. Never shown on the public site.
	register_post_type(
		POST_TYPE,
		array(
			'label'        => __( 'Books', 'starter-app' ),
			'public'       => false,
			'show_ui'      => false,
			'show_in_rest' => false, // Exposed only through our own, ownership-checked routes.
			'supports'     => array( 'title', 'author' ),
		)
	);

	// The extra fields are post meta. show_in_rest is false on purpose: the only way in
	// is our own routes, which check ownership and validate every value. The
	// sanitize callbacks are a second layer in case other code writes these keys.
	$meta = array(
		'single'       => true,
		'show_in_rest' => false,
	);
	register_post_meta( POST_TYPE, '_starter_app_id', $meta + array( 'type' => 'string', 'sanitize_callback' => 'sanitize_text_field' ) );
	register_post_meta( POST_TYPE, '_starter_app_author', $meta + array( 'type' => 'string', 'sanitize_callback' => 'sanitize_text_field' ) );
	register_post_meta( POST_TYPE, '_starter_app_status', $meta + array( 'type' => 'string', 'default' => 'want', 'sanitize_callback' => __NAMESPACE__ . '\\clean_status' ) );
	register_post_meta( POST_TYPE, '_starter_app_rating', $meta + array( 'type' => 'integer', 'default' => 0, 'sanitize_callback' => __NAMESPACE__ . '\\clean_rating' ) );
	register_post_meta( POST_TYPE, '_starter_app_note', $meta + array( 'type' => 'string', 'sanitize_callback' => 'sanitize_textarea_field' ) );

	add_rewrite_rule( '^app/?$', 'index.php?starter_app=shell', 'top' );
	add_rewrite_rule( '^app/manifest\.webmanifest$', 'index.php?starter_app=manifest', 'top' );
	add_rewrite_rule( '^app/sw\.js$', 'index.php?starter_app=sw', 'top' );
}

/**
 * Keeps a status inside the allowed list.
 *
 * @param mixed $value Raw value.
 * @return string
 */
function clean_status( $value ) {
	return in_array( $value, STATUSES, true ) ? $value : 'want';
}

/**
 * Keeps a rating a whole number from 0 to 5.
 *
 * @param mixed $value Raw value.
 * @return int
 */
function clean_rating( $value ) {
	return max( 0, min( 5, (int) $value ) );
}

/**
 * Adds our query var.
 *
 * @param string[] $vars Public query vars.
 * @return string[]
 */
function query_vars( $vars ) {
	$vars[] = 'starter_app';
	return $vars;
}

/**
 * Activation: register rules, flush them once, run migrations.
 */
function activate() {
	register();
	flush_rewrite_rules();
	maybe_upgrade();
}

/**
 * Versioned migrations. Each step runs once, in order.
 * To change the data later: bump DB_VERSION and add `if ( $installed < 3 ) { ... }`.
 */
function maybe_upgrade() {
	$installed = (int) get_option( 'starter_app_db_version', 0 );
	if ( $installed >= DB_VERSION ) {
		return;
	}
	// Version 1: books use a post type, nothing to migrate.
	// Version 2: the book fields (author, status, rating, note) arrived as post meta.
	// A real app that had saved records in an older shape would convert them here,
	// for example `if ( $installed < 2 ) { ...rewrite old records... }`. This starter
	// is a fresh start, so there is nothing to convert.
	update_option( 'starter_app_db_version', DB_VERSION, false );
}

/**
 * REST argument schemas. Create and update share the field rules. Only create
 * requires a title and fills in defaults, so a PATCH never resets a field by accident.
 *
 * @param bool $creating True for POST, false for PATCH.
 * @return array
 */
function book_args( $creating ) {
	$args = array(
		'title'  => array(
			'type'              => 'string',
			'minLength'         => 1,
			'maxLength'         => 200,
			'sanitize_callback' => 'sanitize_text_field',
		),
		'author' => array(
			'type'              => 'string',
			'maxLength'         => 200,
			'sanitize_callback' => 'sanitize_text_field',
		),
		'status' => array(
			'type' => 'string',
			'enum' => STATUSES,
		),
		'rating' => array(
			'type'    => 'integer',
			'minimum' => 0, // 0 means "not rated yet".
			'maximum' => 5,
		),
		'note'   => array(
			'type'              => 'string',
			'maxLength'         => 2000,
			'sanitize_callback' => 'sanitize_textarea_field',
		),
	);

	if ( $creating ) {
		$args['title']['required'] = true;
		$args['status']['default'] = 'want';
		$args['rating']['default'] = 0;
		$args['id']                = array(
			'type'     => 'string',
			'pattern'  => '^' . ID_PATTERN . '$',
			'required' => true,
		);
	}
	return $args;
}

/**
 * REST routes. Every route requires a signed-in user and only touches that user's books.
 */
function register_routes() {
	$signed_in = static function () {
		return is_user_logged_in();
	};

	register_rest_route(
		REST_NS,
		'/books',
		array(
			array(
				'methods'             => \WP_REST_Server::READABLE,
				'callback'            => __NAMESPACE__ . '\\list_books',
				'permission_callback' => $signed_in,
			),
			array(
				'methods'             => \WP_REST_Server::CREATABLE,
				'callback'            => __NAMESPACE__ . '\\create_book',
				'permission_callback' => $signed_in,
				'args'                => book_args( true ),
			),
		)
	);

	register_rest_route(
		REST_NS,
		'/books/(?P<id>' . ID_PATTERN . ')',
		array(
			array(
				'methods'             => \WP_REST_Server::EDITABLE,
				'callback'            => __NAMESPACE__ . '\\update_book',
				'permission_callback' => $signed_in,
				'args'                => book_args( false ),
			),
			array(
				'methods'             => \WP_REST_Server::DELETABLE,
				'callback'            => __NAMESPACE__ . '\\delete_book',
				'permission_callback' => $signed_in,
			),
		)
	);
}

/**
 * Finds one of the current user's books by its client-generated ID.
 *
 * The ID lives in its own meta field. post_name can't hold it reliably, because
 * WordPress keeps slugs unique across all users and adds "-2" to a repeat. Books
 * saved before the field existed have the ID only in post_name, so that's the fallback.
 *
 * @param string $id Book UUID.
 * @return \WP_Post|null
 */
function find_own_book( $id ) {
	$user_id = get_current_user_id();
	$lookups = array(
		array(
			'meta_key'   => '_starter_app_id', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- Limited to one person's books.
			'meta_value' => $id, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value
		),
		array( 'name' => $id ),
	);
	foreach ( $lookups as $lookup ) {
		$posts = get_posts(
			$lookup + array(
				'post_type'   => POST_TYPE,
				'author'      => $user_id,
				'post_status' => 'publish',
				'numberposts' => 1,
			)
		);
		// Double-check ownership: never trust the ID the client sent.
		if ( ! empty( $posts ) && (int) $posts[0]->post_author === $user_id ) {
			return $posts[0];
		}
	}
	return null;
}

/**
 * The shape the app sees.
 *
 * @param \WP_Post $post Book post.
 * @return array
 */
function to_response( $post ) {
	$id = (string) get_post_meta( $post->ID, '_starter_app_id', true );
	return array(
		'id'         => '' !== $id ? $id : $post->post_name, // Older books have no ID field.
		'title'      => $post->post_title,
		'author'     => (string) get_post_meta( $post->ID, '_starter_app_author', true ),
		'status'     => clean_status( get_post_meta( $post->ID, '_starter_app_status', true ) ),
		'rating'     => clean_rating( get_post_meta( $post->ID, '_starter_app_rating', true ) ),
		'note'       => (string) get_post_meta( $post->ID, '_starter_app_note', true ),
		'updated_at' => mysql_to_rfc3339( $post->post_modified_gmt ),
	);
}

/**
 * Saves the meta fields that were sent. Fields left out stay as they were.
 *
 * @param int              $post_id Book post ID.
 * @param \WP_REST_Request $request Request (already validated against the args schema).
 */
function save_fields( $post_id, $request ) {
	$map = array(
		'author' => '_starter_app_author',
		'status' => '_starter_app_status',
		'rating' => '_starter_app_rating',
		'note'   => '_starter_app_note',
	);
	foreach ( $map as $field => $meta_key ) {
		if ( isset( $request[ $field ] ) ) {
			update_post_meta( $post_id, $meta_key, $request[ $field ] );
		}
	}
}

/**
 * GET /books
 */
function list_books() {
	$posts = get_posts(
		array(
			'post_type'     => POST_TYPE,
			'author'        => get_current_user_id(),
			'post_status'   => 'publish',
			'numberposts'   => 500,
			'orderby'       => 'date',
			'order'         => 'ASC',
			'no_found_rows' => true,
		)
	);
	return rest_ensure_response( array_map( __NAMESPACE__ . '\\to_response', $posts ) );
}

/**
 * POST /books. Safe to retry: the same ID never creates a duplicate.
 *
 * @param \WP_REST_Request $request Request.
 */
function create_book( $request ) {
	$existing = find_own_book( $request['id'] );
	if ( $existing ) {
		return rest_ensure_response( to_response( $existing ) );
	}

	// sanitize_text_field can empty a title (for example "<b></b>"), so check again.
	if ( '' === trim( $request['title'] ) ) {
		return new \WP_Error( 'starter_app_bad_title', __( 'A title is required.', 'starter-app' ), array( 'status' => 400 ) );
	}

	$post_id = wp_insert_post(
		array(
			'post_type'   => POST_TYPE,
			'post_status' => 'publish',
			'post_title'  => $request['title'],
			'post_name'   => $request['id'],
			'post_author' => get_current_user_id(),
			'meta_input'  => array( '_starter_app_id' => $request['id'] ),
		),
		true
	);
	if ( is_wp_error( $post_id ) ) {
		return $post_id;
	}
	save_fields( $post_id, $request );

	$response = rest_ensure_response( to_response( get_post( $post_id ) ) );
	$response->set_status( 201 );
	return $response;
}

/**
 * PATCH /books/{id}. Accepts any subset of title, author, status, rating and note.
 *
 * @param \WP_REST_Request $request Request.
 */
function update_book( $request ) {
	$post = find_own_book( $request['id'] );
	if ( ! $post ) {
		return new \WP_Error( 'starter_app_not_found', __( 'Book not found.', 'starter-app' ), array( 'status' => 404 ) );
	}

	$title = isset( $request['title'] ) ? $request['title'] : $post->post_title;
	if ( '' === trim( $title ) ) {
		return new \WP_Error( 'starter_app_bad_title', __( 'A title is required.', 'starter-app' ), array( 'status' => 400 ) );
	}

	save_fields( $post->ID, $request );
	// Always update the post so updated_at changes, which sync relies on.
	wp_update_post(
		array(
			'ID'         => $post->ID,
			'post_title' => $title,
		)
	);

	return rest_ensure_response( to_response( get_post( $post->ID ) ) );
}

/**
 * DELETE /books/{id}
 *
 * @param \WP_REST_Request $request Request.
 */
function delete_book( $request ) {
	$post = find_own_book( $request['id'] );
	if ( ! $post ) {
		return new \WP_Error( 'starter_app_not_found', __( 'Book not found.', 'starter-app' ), array( 'status' => 404 ) );
	}
	wp_delete_post( $post->ID, true );
	return new \WP_REST_Response( null, 204 );
}

/**
 * Serves the app shell, manifest and service worker under /app/.
 */
function serve() {
	$what = get_query_var( 'starter_app' );

	if ( 'manifest' === $what ) {
		header( 'Content-Type: application/manifest+json; charset=utf-8' );
		echo wp_json_encode( manifest() );
		exit;
	}

	if ( 'sw' === $what ) {
		header( 'Content-Type: application/javascript; charset=utf-8' );
		header( 'Cache-Control: no-cache' );
		readfile( __DIR__ . '/assets/sw.js' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_readfile -- Static file shipped with the plugin.
		exit;
	}

	if ( 'shell' === $what ) {
		if ( ! is_user_logged_in() ) {
			auth_redirect(); // Sends the visitor to log in, then back to /app/. Exits.
		}
		nocache_headers();
		$notice = '';
		// The link from the "confirm your new email" message lands here.
		if ( isset( $_GET['confirm_email'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- The secret key in the link is the check.
			$result = confirm_email_change( get_current_user_id(), sanitize_text_field( wp_unslash( $_GET['confirm_email'] ) ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$notice = is_wp_error( $result ) ? $result->get_error_message() : __( 'Your email address is updated.', 'starter-app' );
		}
		render_shell( $notice );
		exit;
	}
}

/**
 * The web app manifest that makes the app installable.
 *
 * @return array
 */
function manifest() {
	$base = home_url( '/app/' );
	return array(
		'name'             => __( 'Reading Log', 'starter-app' ),
		'short_name'       => __( 'Reading', 'starter-app' ),
		'start_url'        => $base,
		'scope'            => $base,
		'display'          => 'standalone',
		'background_color' => '#ffffff',
		'theme_color'      => '#3858e9',
		'icons'            => array(
			array(
				'src'     => plugins_url( 'assets/icon.svg', __FILE__ ),
				'sizes'   => 'any',
				'type'    => 'image/svg+xml',
				'purpose' => 'any maskable',
			),
		),
	);
}

/**
 * Prints the minimal app shell. It skips the theme so the app loads fast.
 *
 * @param string $notice A message to show on load, for example after confirming an email change.
 */
function render_shell( $notice = '' ) {
	$base = home_url( '/app/' );

	wp_register_style( 'starter-app', plugins_url( 'assets/app.css', __FILE__ ), array(), VERSION );
	wp_register_script( 'starter-app', plugins_url( 'assets/app.js', __FILE__ ), array( 'wp-i18n' ), VERSION, array( 'strategy' => 'defer' ) );
	wp_set_script_translations( 'starter-app', 'starter-app' );
	wp_add_inline_script(
		'starter-app',
		'window.starterApp = ' . wp_json_encode(
			array(
				'restUrl'   => esc_url_raw( rest_url( REST_NS . '/' ) ),
				'nonce'     => wp_create_nonce( 'wp_rest' ),
				'sw'        => $base . 'sw.js?v=' . VERSION,
				'scope'     => wp_parse_url( $base, PHP_URL_PATH ),
				// Keys the offline copy to this person, so a shared device never shows one
				// person's books to the next.
				'userId'    => get_current_user_id(),
				'notice'    => $notice,
				'homeUrl'   => home_url( '/' ),
			)
		) . ';',
		'before'
	);
	?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="theme-color" content="#3858e9">
	<title><?php esc_html_e( 'Reading Log', 'starter-app' ); ?></title>
	<link rel="manifest" href="<?php echo esc_url( $base . 'manifest.webmanifest' ); ?>">
	<?php wp_print_styles( array( 'starter-app' ) ); ?>
</head>
<body>
	<main class="app">
		<header class="app-header">
			<h1><?php esc_html_e( 'Reading Log', 'starter-app' ); ?></h1>
			<?php // After logging out, return to /app/: it shows the login form, then brings the next person straight back into the app. ?>
			<nav class="app-nav">
				<a id="nav-books" href="#"><?php esc_html_e( 'Books', 'starter-app' ); ?></a>
				<a id="nav-account" href="#account"><?php esc_html_e( 'Account', 'starter-app' ); ?></a>
				<a id="logout" href="<?php echo esc_url( wp_logout_url( $base ) ); ?>"><?php esc_html_e( 'Log out', 'starter-app' ); ?></a>
			</nav>
		</header>
		<p id="status" class="status" role="status" aria-live="polite"></p>
		<div id="books-view">
		<form id="add-form" class="add-form">
			<label for="add-title" class="screen-reader-text"><?php esc_html_e( 'Title', 'starter-app' ); ?></label>
			<input id="add-title" type="text" maxlength="200" required placeholder="<?php esc_attr_e( 'Title', 'starter-app' ); ?>">
			<label for="add-author" class="screen-reader-text"><?php esc_html_e( 'Author', 'starter-app' ); ?></label>
			<input id="add-author" type="text" maxlength="200" placeholder="<?php esc_attr_e( 'Author', 'starter-app' ); ?>">
			<button type="submit"><?php esc_html_e( 'Add book', 'starter-app' ); ?></button>
		</form>
		<div id="shelves"></div>
		</div>
		<?php render_account_view(); ?>
		<p id="install-hint" class="install-hint" hidden><?php esc_html_e( 'To install on iPhone or iPad: tap Share, then Add to Home Screen.', 'starter-app' ); ?></p>
	</main>
	<?php wp_print_scripts( array( 'starter-app' ) ); ?>
</body>
</html>
	<?php
}

/**
 * The account screen's markup. app.js fills in the values and handles each form.
 * Everything a person would otherwise need wp-admin for lives here.
 */
function render_account_view() {
	?>
		<section id="account-view" class="account" hidden aria-labelledby="account-title">
			<h2 id="account-title"><?php esc_html_e( 'Account', 'starter-app' ); ?></h2>
			<p class="muted"><?php esc_html_e( 'Signed in as', 'starter-app' ); ?> <strong id="account-username"></strong></p>

			<form id="profile-form" class="card">
				<h3><?php esc_html_e( 'Your name', 'starter-app' ); ?></h3>
				<label for="profile-name"><?php esc_html_e( 'Name', 'starter-app' ); ?></label>
				<input id="profile-name" type="text" maxlength="100" required autocomplete="name">
				<button type="submit"><?php esc_html_e( 'Save name', 'starter-app' ); ?></button>
			</form>

			<form id="email-form" class="card">
				<h3><?php esc_html_e( 'Email', 'starter-app' ); ?></h3>
				<p><?php esc_html_e( 'Current email:', 'starter-app' ); ?> <strong id="account-email"></strong></p>
				<p id="pending-email" class="muted" hidden></p>
				<label for="email-new"><?php esc_html_e( 'New email', 'starter-app' ); ?></label>
				<input id="email-new" type="email" required autocomplete="email">
				<label for="email-password"><?php esc_html_e( 'Current password', 'starter-app' ); ?></label>
				<input id="email-password" type="password" required autocomplete="current-password">
				<p class="muted"><?php esc_html_e( 'We send a link to the new address. Your email changes when you open it.', 'starter-app' ); ?></p>
				<button type="submit"><?php esc_html_e( 'Send confirmation link', 'starter-app' ); ?></button>
			</form>

			<form id="password-form" class="card">
				<h3><?php esc_html_e( 'Password', 'starter-app' ); ?></h3>
				<label for="password-current"><?php esc_html_e( 'Current password', 'starter-app' ); ?></label>
				<input id="password-current" type="password" required autocomplete="current-password">
				<label for="password-new"><?php esc_html_e( 'New password (at least 8 characters)', 'starter-app' ); ?></label>
				<input id="password-new" type="password" required minlength="8" autocomplete="new-password">
				<label for="password-confirm"><?php esc_html_e( 'New password again', 'starter-app' ); ?></label>
				<input id="password-confirm" type="password" required minlength="8" autocomplete="new-password">
				<p class="muted"><?php esc_html_e( 'Changing your password signs you out on your other devices.', 'starter-app' ); ?></p>
				<button type="submit"><?php esc_html_e( 'Change password', 'starter-app' ); ?></button>
			</form>

			<div class="card">
				<h3><?php esc_html_e( 'Other devices', 'starter-app' ); ?></h3>
				<p class="muted"><?php esc_html_e( 'Lost a phone or signed in on a shared computer? Sign out everywhere except here.', 'starter-app' ); ?></p>
				<button id="signout-others" type="button"><?php esc_html_e( 'Sign out other devices', 'starter-app' ); ?></button>
			</div>

			<div class="card">
				<h3><?php esc_html_e( 'Your data', 'starter-app' ); ?></h3>
				<p class="muted"><?php esc_html_e( 'Download your account details and all your books as a file.', 'starter-app' ); ?></p>
				<button id="export" type="button"><?php esc_html_e( 'Download my data', 'starter-app' ); ?></button>
			</div>

			<form id="delete-form" class="card danger-zone">
				<h3><?php esc_html_e( 'Delete account', 'starter-app' ); ?></h3>
				<p id="delete-staff" class="muted" hidden><?php esc_html_e( 'Site staff accounts are managed in the WordPress dashboard.', 'starter-app' ); ?></p>
				<div id="delete-fields">
					<p class="muted"><?php esc_html_e( 'This permanently deletes your account and all your books. It cannot be undone. Download your data first if you want a copy.', 'starter-app' ); ?></p>
					<label for="delete-password"><?php esc_html_e( 'Current password', 'starter-app' ); ?></label>
					<input id="delete-password" type="password" required autocomplete="current-password">
					<button id="delete-account" type="submit" class="danger"><?php esc_html_e( 'Delete my account', 'starter-app' ); ?></button>
				</div>
			</form>
		</section>
	<?php
}
