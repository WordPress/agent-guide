// Boots every site Blueprint and the starter app in WordPress Playground and checks the result.
// Usage: node maintenance/test-blueprints.mjs            against the latest stable WordPress
//        node maintenance/test-blueprints.mjs --wp=beta  against the next release (run during beta/RC)
// Needs Node 24.18+ and network access (Playground downloads WordPress and directory plugins).
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GUIDE, ROOT, STATE } from './lib.mjs';

const wp = ( process.argv.find( ( a ) => a.startsWith( '--wp=' ) ) || '--wp=latest' ).slice( 5 );
const work = mkdtempSync( join( tmpdir(), 'guide-bp-' ) );
const out = join( work, 'out' );
mkdirSync( out );
const results = {};
let failed = false;

// The generator tag every Blueprint writes. Edition and version must match the guide under test,
// which skill.md states; profile is the site profile's name, or starter-app for the starter app.
const [ , EDITION, VERSION ] = readFileSync( join( GUIDE, 'skill.md' ), 'utf8' ).match( /content="WordPress agent guide; edition=([\w-]+); version=([\w.-]+); profile=none"/ );

function checkTag( name, profile ) {
	const r = results[ name ];
	if ( ! r || r.error ) return;
	const want = `<meta name="generator" content="WordPress agent guide; edition=${ EDITION }; version=${ VERSION }; profile=${ profile }">`;
	if ( r.marker !== want ) {
		failed = true;
		console.log( `FAIL ${ name }: the agent guide generator tag was ${ JSON.stringify( r.marker ) }, expected ${ JSON.stringify( want ) }` );
	}
}

// Appended to each site Blueprint and the starter app's: records what the site ended up with.
const REPORT = ( name ) => `<?php require '/wordpress/wp-load.php';
$front = get_post( (int) get_option( 'page_on_front' ) );
ob_start();
do_action( 'wp_head' );
preg_match( '/<meta name="generator" content="WordPress agent guide;[^"]*">/', ob_get_clean(), $marker );
// A new post's link must lead to that post, so stale rewrite rules fail here.
$post = wp_insert_post( array( 'post_status' => 'publish', 'post_title' => 'Permalink check', 'post_content' => 'Test' ) );
file_put_contents( '/test-out/${ name }.json', wp_json_encode( array(
	'wp'         => get_bloginfo( 'version' ),
	'front_page' => $front ? $front->post_title : null,
	'pages'      => wp_list_pluck( get_pages(), 'post_title' ),
	'post_types' => array_values( get_post_types( array( '_builtin' => false, 'public' => true ) ) ),
	'plugins'    => get_option( 'active_plugins' ),
	'marker'     => $marker ? $marker[0] : null,
	'post_opens' => url_to_postid( get_permalink( $post ) ) === $post,
	'php_errors' => error_get_last(),
) ) );`;

function run( name, blueprint, extraArgs = [] ) {
	blueprint.preferredVersions = { ...blueprint.preferredVersions, wp };
	const file = join( work, `${ name }.json` );
	writeFileSync( file, JSON.stringify( blueprint ) );
	try {
		execFileSync( 'npx', [ '-y', '@wp-playground/cli@latest', 'run-blueprint', `--blueprint=${ file }`, `--mount=${ out }:/test-out`, ...extraArgs ], { stdio: 'pipe', timeout: 300000 } );
		results[ name ] = JSON.parse( readFileSync( join( out, `${ name }.json` ), 'utf8' ) );
		console.log( `ok   ${ name }`, JSON.stringify( results[ name ] ) );
	} catch ( e ) {
		failed = true;
		results[ name ] = { error: String( e.stderr || e.message ).split( '\n' ).filter( ( l ) => ! l.includes( 'npm warn' ) ).join( ' ' ).slice( 0, 500 ) };
		console.log( `FAIL ${ name }`, results[ name ].error );
	}
}

const dir = join( GUIDE, 'sites', 'blueprints' );
for ( const file of readdirSync( dir ).filter( ( f ) => f.endsWith( '.json' ) ) ) {
	const name = file.replace( '.json', '' );
	const blueprint = JSON.parse( readFileSync( join( dir, file ), 'utf8' ) );
	blueprint.steps.push( { step: 'runPHP', code: REPORT( name ) } );
	run( name, blueprint );
	const r = results[ name ];
	if ( r && ! r.error && ( ! r.front_page || r.pages.length < 3 ) ) {
		failed = true;
		console.log( `FAIL ${ name }: expected a front page and at least 3 pages` );
	}
	if ( r && ! r.error && ! r.post_opens ) {
		failed = true;
		console.log( `FAIL ${ name }: post links don't open the post. End the content step with flush_rewrite_rules();` );
	}
	checkTag( name, name.replace( /-example$/, '' ) );
}

// The starter app's own Blueprint, the one people run: check the tag it writes.
const STARTER = join( GUIDE, 'starters', 'starter-app' );
const starterMount = `--mount=${ STARTER }:/wordpress/wp-content/plugins/starter-app`;
const starterBlueprint = JSON.parse( readFileSync( join( STARTER, 'blueprint.json' ), 'utf8' ) );
starterBlueprint.steps.push( { step: 'runPHP', code: REPORT( 'starter-app-blueprint' ) } );
run( 'starter-app-blueprint', starterBlueprint, [ starterMount ] );
checkTag( 'starter-app-blueprint', 'starter-app' );

// The starter app also has its own API test.
const starterTest = JSON.parse( readFileSync( join( ROOT, 'maintenance', 'tests', 'starter-app-test.blueprint.json' ), 'utf8' ) );
run( 'starter-app', starterTest, [ starterMount ] );
const s = results[ 'starter-app' ];
const expect = {
	logged_out_list: 401, create_status: 201, create_retry_status: 200, count_after_retry: 1,
	bad_id: 400, missing_title: 400, bad_status: 400, bad_rating: 400, count_after_bad: 1,
	patch_status: 'finished', patch_rating: 4, patch_kept_author: 'Frank Herbert', patch_bad_rating: 400, patch_note: 'Loved it so much',
	other_user_sees: 0, other_user_patch: 404, other_user_delete: 404,
	same_uuid_create: 201, same_uuid_id: '0b6f5c1e-2d3a-4b5c-8d9e-0f1a2b3c4d5e', same_uuid_retry: 200, same_uuid_patch: 200, same_uuid_delete: 204,
	rating_untouched: 4,
	owner_delete: 204, count_after_delete: 0,
	older_book_patch: 200, new_owner_sees: '5c6f5c1e-2d3a-4b5c-8d9e-0f1a2b3c4d5e 6c6f5c1e-2d3a-4b5c-8d9e-0f1a2b3c4d5e',
	new_owner_patch: 200, new_owner_retry: 200, new_owner_older_patch: 200,
	moved_other_patch: 404, moved_other_delete: 404, older_other_patch: 404,
	new_owner_delete: 204, new_owner_older_delete: 204,
	db_version: 2, rewrite: true,
	login_to_app: true, admin_login_unchanged: true, app_user_no_toolbar: true, admin_keeps_toolbar: true,
	acct_username: 'other', acct_can_delete: true, acct_name: 'Reader Two',
	email_wrong_password: 403, email_taken: 400, email_request: 200, email_pending: 'new@example.com',
	email_unchanged_until_confirm: 'other@example.com', email_sent_to: 'new@example.com',
	confirm_bad_key: true, confirm_good_key: true, email_after_confirm: 'new@example.com',
	password_wrong: 403, password_too_short: 400, password_change: 200, password_works: true, signout_others: 204,
	export_books: 1, export_email: 'new@example.com', privacy_export_items: 1,
	delete_wrong_password: 403, delete_account: 204, user_gone: true, books_gone: true,
	staff_cannot_delete: 403, staff_can_delete_flag: false, sw_no_redirect: true,
};
if ( s && ! s.error ) {
	for ( const [ k, v ] of Object.entries( expect ) ) {
		if ( s[ k ] !== v ) {
			failed = true;
			console.log( `FAIL starter-app: ${ k } was ${ JSON.stringify( s[ k ] ) }, expected ${ JSON.stringify( v ) }` );
		}
	}
	if ( s.create?.data?.title !== 'Dune' ) {
		failed = true;
		console.log( 'FAIL starter-app: title was not sanitized' );
	}
}

writeFileSync( join( STATE, `blueprint-results-${ wp }.json` ), JSON.stringify( { wp, date: new Date().toISOString().slice( 0, 10 ), results }, null, 2 ) + '\n' );
rmSync( work, { recursive: true, force: true } );
process.exit( failed ? 1 : 0 );
