// Builds a site from the project: every guide file as a readable page, plus the raw files.
// Usage: node maintenance/review-site.mjs <output-dir>
//        node maintenance/review-site.mjs <output-dir> --public <base-url>
// Without --public it builds the private review copy: every page says noindex.
// With --public it builds the copy for the guide's permanent public address (<base-url>, ending in /):
// pages can be indexed and carry canonical links and schema.org data, and the site gets sitemap.xml,
// robots.txt and llms.txt so search engines, AI search tools and agents can find it.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { GUIDE, ROOT, readDoc, slug } from './lib.mjs';

const OUT = process.argv[ 2 ];
const arg = ( name ) => {
	const i = process.argv.indexOf( name );
	return i > 2 ? process.argv[ i + 1 ] : undefined;
};
let BASE = arg( '--public' );
if ( ! OUT || OUT.startsWith( '--' ) || ( process.argv.includes( '--public' ) && ! /^https:\/\//.test( BASE || '' ) ) ) {
	console.error( 'Usage: node maintenance/review-site.mjs <output-dir> [--public https://example.org/agents/]' );
	process.exit( 1 );
}
if ( BASE && ! BASE.endsWith( '/' ) ) BASE += '/';

const esc = ( s ) => s.replace( /&/g, '&amp;' ).replace( /</g, '&lt;' ).replace( />/g, '&gt;' ).replace( /"/g, '&quot;' );

// Links: .md pages become .html pages; other relative files point at the raw copy.
function href( url ) {
	if ( /^(https?:|mailto:|#)/.test( url ) ) return url;
	const [ file, anchor ] = url.split( '#' );
	if ( file.endsWith( '/' ) ) return url;
	const out = file.endsWith( '.md' ) ? file.replace( /\.md$/, '.html' ) : file.endsWith( '.php' ) ? file + '.txt' : file;
	return out + ( anchor ? '#' + anchor : '' );
}

function inline( text ) {
	const codes = [];
	let s = text.replace( /`([^`]+)`/g, ( _, c ) => `\u0000${ codes.push( c ) - 1 }\u0000` );
	s = esc( s );
	s = s.replace( /\[([^\]]+)\]\(([^)\s]+)\)/g, ( _, t, u ) => `<a href="${ esc( href( u.replace( /&amp;/g, '&' ) ) ) }">${ t }</a>` );
	s = s.replace( /(^|[\s(])(https?:\/\/[^\s<)]+[^\s<).,;:])/g, '$1<a href="$2">$2</a>' );
	s = s.replace( /\*\*([^*]+)\*\*/g, '<strong>$1</strong>' ).replace( /(^|[^\w*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>' );
	return s.replace( /\u0000(\d+)\u0000/g, ( _, i ) => `<code>${ esc( codes[ i ] ) }</code>` );
}

// A small Markdown renderer for the subset this project uses.
function markdown( md ) {
	const lines = md.replace( /\r/g, '' ).split( '\n' );
	const html = [];
	const toc = [];
	let i = 0;
	while ( i < lines.length ) {
		const line = lines[ i ];
		if ( /^```/.test( line ) ) {
			const lang = line.slice( 3 ).trim();
			const code = [];
			for ( i++; i < lines.length && ! /^```/.test( lines[ i ] ); i++ ) code.push( lines[ i ] );
			i++;
			html.push( `<pre${ lang ? ` data-lang="${ esc( lang ) }"` : '' }><code>${ esc( code.join( '\n' ) ) }</code></pre>` );
			continue;
		}
		const h = line.match( /^(#{1,6})\s+(.*)$/ );
		if ( h ) {
			const level = h[ 1 ].length;
			const id = slug( h[ 2 ] );
			if ( level === 2 || level === 3 ) toc.push( { level, id, text: h[ 2 ] } );
			html.push( `<h${ level } id="${ id }">${ inline( h[ 2 ] ) }</h${ level }>` );
			i++;
			continue;
		}
		if ( /^\|/.test( line ) ) {
			const rows = [];
			for ( ; i < lines.length && /^\|/.test( lines[ i ] ); i++ ) rows.push( lines[ i ] );
			const cells = ( r ) => r.replace( /^\||\|$/g, '' ).split( '|' ).map( ( c ) => c.trim() );
			const body = rows.slice( 2 ).map( ( r ) => `<tr>${ cells( r ).map( ( c ) => `<td>${ inline( c ) }</td>` ).join( '' ) }</tr>` ).join( '' );
			html.push( `<div class="table"><table><thead><tr>${ cells( rows[ 0 ] ).map( ( c ) => `<th scope="col">${ inline( c ) }</th>` ).join( '' ) }</tr></thead><tbody>${ body }</tbody></table></div>` );
			continue;
		}
		if ( /^\s*([-*]|\d+\.)\s/.test( line ) ) {
			const ordered = /^\s*\d+\./.test( line );
			const items = [];
			for ( ; i < lines.length && ( /^\s*([-*]|\d+\.)\s/.test( lines[ i ] ) || ( /^\s{2,}\S/.test( lines[ i ] ) && items.length ) ); i++ ) {
				const m = lines[ i ].match( /^(\s*)([-*]|\d+\.)\s+(.*)$/ );
				if ( m && m[ 1 ].length < 2 ) items.push( { text: m[ 3 ], sub: [] } );
				else items[ items.length - 1 ].sub.push( ( m ? m[ 3 ] : lines[ i ].trim() ) );
			}
			const tag = ordered ? 'ol' : 'ul';
			html.push( `<${ tag }>${ items.map( ( it ) => {
				let t = it.text;
				const box = t.match( /^\[( |x)\]\s+/ );
				if ( box ) t = `<span class="box" aria-hidden="true">${ box[ 1 ] === 'x' ? '☑' : '☐' }</span> ` + inline( t.slice( box[ 0 ].length ) );
				else t = inline( t );
				return `<li>${ t }${ it.sub.length ? `<ul>${ it.sub.map( ( s ) => `<li>${ inline( s ) }</li>` ).join( '' ) }</ul>` : '' }</li>`;
			} ).join( '' ) }</${ tag }>` );
			continue;
		}
		if ( /^>\s?/.test( line ) ) {
			const quote = [];
			for ( ; i < lines.length && /^>\s?/.test( lines[ i ] ); i++ ) quote.push( lines[ i ].replace( /^>\s?/, '' ) );
			html.push( `<blockquote><p>${ inline( quote.join( ' ' ) ) }</p></blockquote>` );
			continue;
		}
		if ( ! line.trim() ) {
			i++;
			continue;
		}
		const para = [];
		for ( ; i < lines.length && lines[ i ].trim() && ! /^(#|```|\||>|\s*([-*]|\d+\.)\s)/.test( lines[ i ] ); i++ ) para.push( lines[ i ] );
		html.push( `<p>${ inline( para.join( ' ' ) ) }</p>` );
	}
	return { html: html.join( '\n' ), toc };
}

// Pages, in navigation order.
const manifest = JSON.parse( readFileSync( join( GUIDE, 'manifest.json' ), 'utf8' ) );
const SITE_NAME = manifest.name;
const NAV = [
	{ group: 'Project', pages: [ { out: 'index.html', src: join( ROOT, 'ABOUT.md' ), title: 'About this project' }, { out: 'maintaining.html', src: join( ROOT, 'MAINTAINING.md' ), title: 'Maintaining the guide' } ] },
	{ group: 'Start here', paths: [ 'skill.md', 'intents.md' ] },
	{ group: 'Core knowledge', prefix: 'core/' },
	{ group: 'Apps', prefix: 'apps/' },
	{ group: 'Starter app', prefix: 'starters/' },
	{ group: 'Site catalog', prefix: 'sites/' },
];
// The public site leaves out the project's own notes (ABOUT.md, MAINTAINING.md): its front page is a
// generated overview of the guide instead.
if ( BASE ) NAV[ 0 ] = { group: 'Overview', pages: [ { out: 'index.html', title: SITE_NAME, landing: true } ] };
for ( const section of NAV ) {
	if ( section.pages ) continue;
	const paths = section.paths || manifest.files.map( ( f ) => f.path ).filter( ( p ) => p.startsWith( section.prefix ) );
	section.pages = paths.map( ( p ) => {
		const f = manifest.files.find( ( m ) => m.path === p );
		const title = p === 'skill.md' ? 'Entry file (skill.md)' : f.title;
		return { out: 'guide/' + p.replace( /\.md$/, '.html' ), src: join( GUIDE, p ), path: p, title, meta: f };
	} );
}

const CSS = `
:root { color-scheme: light dark; --bg: #fff; --surface: #f6f7f9; --fg: #1d2327; --muted: #50575e; --line: #dcdcde; --accent: #3858e9; --code: #f0f0f1; }
@media (prefers-color-scheme: dark) { :root { --bg: #16181b; --surface: #1e2125; --fg: #e8eaed; --muted: #a7aaad; --line: #33373c; --accent: #8ea4ff; --code: #23272c; } }
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 1rem/1.6 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
a { color: var(--accent); text-underline-offset: 2px; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.try { border: 1px solid var(--line, #ccc); border-radius: 8px; padding: 12px 16px; margin: 16px 0; }
.try-button { display: inline-block; background: #3858e9; color: #fff; padding: 10px 16px; border-radius: 6px; text-decoration: none; font-weight: 600; }
.try-button:hover { background: #2145e6; color: #fff; }
.skip { position: absolute; left: -999px; top: 8px; background: var(--bg); padding: 8px 12px; z-index: 2; }
.skip:focus { left: 8px; }
.top { border-bottom: 1px solid var(--line); padding: 12px 16px; display: flex; gap: 12px; align-items: baseline; flex-wrap: wrap; }
.top strong { font-size: 1.05rem; }
.top span { color: var(--muted); font-size: .9rem; }
.layout { display: grid; grid-template-columns: 1fr; max-width: 1200px; margin: 0 auto; }
nav.side { border-bottom: 1px solid var(--line); padding: 8px 16px; }
nav.side details summary { cursor: pointer; padding: 8px 0; font-weight: 600; }
nav.side .wide { display: none; }
nav.side h2 { font-size: .8rem; letter-spacing: .02em; color: var(--muted); margin: 18px 0 4px; font-weight: 600; }
nav.side ul { list-style: none; padding: 0; margin: 0; }
nav.side a { display: block; padding: 4px 0; text-decoration: none; color: var(--fg); }
nav.side a[aria-current="page"] { color: var(--accent); font-weight: 600; }
main { padding: 24px 16px 64px; min-width: 0; }
article { max-width: 72ch; }
h1 { font-size: clamp(1.9rem, 1.4rem + 2vw, 2.6rem); line-height: 1.15; margin: 0 0 8px; letter-spacing: -.01em; }
h2 { font-size: 1.5rem; line-height: 1.2; margin: 40px 0 8px; }
h3 { font-size: 1.15rem; margin: 28px 0 4px; }
.lede { color: var(--muted); font-size: 1.1rem; margin: 0 0 8px; }
.meta { color: var(--muted); font-size: .85rem; margin: 0 0 24px; }
.meta a { color: inherit; }
code { font: .9em/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; background: var(--code); padding: .1em .3em; border-radius: 4px; }
pre { background: var(--code); padding: 14px 16px; overflow-x: auto; border-radius: 6px; font-size: .88rem; }
pre code { background: none; padding: 0; }
.table { overflow-x: auto; margin: 16px 0; }
table { border-collapse: collapse; width: 100%; font-size: .93rem; }
th, td { text-align: left; vertical-align: top; padding: 8px 10px; border-bottom: 1px solid var(--line); }
th { background: var(--surface); }
blockquote { margin: 16px 0; padding: 4px 16px; border-left: 3px solid var(--accent); background: var(--surface); }
li { margin: 4px 0; }
.box { font-family: ui-monospace, monospace; }
.files td:last-child { white-space: nowrap; color: var(--muted); }
@media (min-width: 880px) {
	.layout { grid-template-columns: 260px 1fr; }
	nav.side { border-bottom: 0; border-right: 1px solid var(--line); padding: 16px 20px; position: sticky; top: 0; height: 100svh; overflow-y: auto; }
	nav.side .narrow { display: none; }
	nav.side .wide { display: block; }
	main { padding: 32px 40px 80px; }
}`;

// The public address of a page. The front page is the base URL itself.
const url = ( out ) => BASE + ( out === 'index.html' ? '' : out );

// Tags that tell search engines and AI tools what a public page is: its one true address (canonical),
// where the raw Markdown lives, and schema.org data (a TechArticle about a WordPress version).
function publicHead( current ) {
	if ( ! BASE || current.out === '404.html' ) return '<meta name="robots" content="noindex">';
	const tags = [ `<link rel="canonical" href="${ esc( url( current.out ) ) }">` ];
	if ( current.path ) tags.push( `<link rel="alternate" type="text/markdown" href="${ esc( BASE + 'guide/' + current.path ) }">` );
	const data = {
		'@context': 'https://schema.org',
		'@type': current.meta ? 'TechArticle' : 'WebPage',
		headline: current.title,
		description: current.meta?.description || manifest.files[ 0 ].description,
		url: url( current.out ),
		inLanguage: 'en',
		isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: BASE },
		publisher: { '@type': 'Organization', name: 'WordPress.org', url: 'https://wordpress.org/' },
		license: 'https://www.gnu.org/licenses/gpl-2.0.html',
	};
	if ( current.meta ) {
		data.dateModified = current.meta.updated;
		data.about = { '@type': 'SoftwareApplication', name: 'WordPress', url: 'https://wordpress.org/', softwareVersion: current.meta.verified_against };
		data.keywords = current.meta.covers.join( ', ' );
	}
	// "<" is escaped so no text in the data can close the script tag early.
	tags.push( `<script type="application/ld+json">${ JSON.stringify( data ).replace( /</g, '\\u003c' ) }</script>` );
	return tags.join( '\n' );
}

function page( current, body ) {
	const depth = current.out.split( '/' ).length - 1;
	const up = depth ? '../'.repeat( depth ) : '';
	const nav = NAV.map( ( s ) => `<h2>${ esc( s.group ) }</h2><ul>${ s.pages.map( ( p ) => `<li><a href="${ up }${ p.out }"${ p === current ? ' aria-current="page"' : '' }>${ esc( p.title ) }</a></li>` ).join( '' ) }</ul>` ).join( '' );
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${ publicHead( current ) }
<title>${ esc( current.title ) } · ${ BASE ? esc( SITE_NAME ) : 'WordPress agent guide (review)' }</title>
<meta name="description" content="${ esc( current.meta?.description || ( BASE ? manifest.files[ 0 ].description : 'Review copy of the WordPress guide for agents.' ) ) }">
<style>${ CSS }</style>
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="top"><strong>${ esc( SITE_NAME ) }</strong><span>${ BASE ? '' : 'Review copy · ' }WordPress ${ esc( manifest.wordpress.stable ) } · built ${ esc( manifest.generated ) }</span></header>
<div class="layout">
<nav class="side" aria-label="Guide pages"><details class="narrow"><summary>All pages</summary>${ nav }</details><div class="wide">${ nav }</div></nav>
<main id="content"><article>
${ body }
</article></main>
</div>
</body>
</html>
`;
}

rmSync( OUT, { recursive: true, force: true } );
mkdirSync( OUT, { recursive: true } );

// "Try the app": a Blueprint that carries the starter's files inside itself, so it runs in
// playground.wordpress.net straight from the URL. The Blueprint sits after the # so it never
// reaches a server.
const APP = join( GUIDE, 'starters', 'starter-app' );
const APP_FILES = [ 'starter-app.php', 'includes/account.php', 'assets/app.js', 'assets/app.css', 'assets/sw.js', 'assets/icon.svg' ];
const seed = `<?php require '/wordpress/wp-load.php';
wp_create_user( 'reader2', 'reader2-test', 'reader2@example.com' );
wp_set_current_user( 1 );
foreach ( array( array( 'Dune', 'Frank Herbert', 'finished', 5 ), array( 'The Left Hand of Darkness', 'Ursula K. Le Guin', 'reading', 0 ), array( 'Piranesi', 'Susanna Clarke', 'want', 0 ) ) as $b ) {
	$r = new WP_REST_Request( 'POST', '/starter-app/v1/books' );
	$r->set_header( 'content-type', 'application/json' );
	$r->set_body( wp_json_encode( array( 'id' => wp_generate_uuid4(), 'title' => $b[0], 'author' => $b[1], 'status' => $b[2], 'rating' => $b[3] ) ) );
	rest_do_request( $r );
}`;
const tryBlueprint = {
	$schema: 'https://playground.wordpress.net/blueprint-schema.json',
	meta: { title: 'Reading Log starter', description: 'The starter app with three sample books and a second test account.', author: 'wordpress-agent-guide' },
	preferredVersions: { php: '8.3', wp: 'latest' },
	landingPage: '/app/',
	login: true,
	siteOptions: { blogname: 'Reading Log', permalink_structure: '/%postname%/' },
	steps: [
		{ step: 'mkdir', path: '/wordpress/wp-content/plugins/starter-app/assets' },
		{ step: 'mkdir', path: '/wordpress/wp-content/plugins/starter-app/includes' },
		...APP_FILES.map( ( f ) => ( { step: 'writeFile', path: `/wordpress/wp-content/plugins/starter-app/${ f }`, data: readFileSync( join( APP, f ), 'utf8' ) } ) ),
		{ step: 'activatePlugin', pluginPath: 'starter-app/starter-app.php' },
		{ step: 'runPHP', code: seed },
	],
};
writeFileSync( join( OUT, 'try-app.blueprint.json' ), JSON.stringify( tryBlueprint, null, 2 ) + '\n' );
const tryUrl = 'https://playground.wordpress.net/#' + encodeURIComponent( JSON.stringify( tryBlueprint ) );
const tryBox = `<div class="try"><p><a class="try-button" href="${ esc( tryUrl ) }" target="_blank" rel="noopener">Try the Reading Log app</a></p><p>Opens a throwaway WordPress in your browser at playground.wordpress.net, signed in as an admin with three sample books. Nothing is saved and nothing to install. To check that people only see their own books, log out and sign in as <code>reader2</code> with password <code>reader2-test</code>. Playground can't install the app or run it offline; that needs a real WordPress host.</p></div>`;

// Public disclosure of the agent guide blueprint file, shown on the public overview page.
const blueprintTag = readFileSync( join( GUIDE, 'skill.md' ), 'utf8' ).match( /<meta name="generator" content="WordPress agent guide;[^"]*">/ )[ 0 ].replace( 'profile=none', 'profile=restaurant' );
const blueprintFileNote = `
## About the agent guide blueprint file

Sites built with this guide can include one small optional file, \`wp-content/mu-plugins/agent-guide-blueprint.php\`, with the site owner's permission. It adds one tag to the head of each page:

\`${ blueprintTag }\`

- **What it says:** which edition and version of the guide was used, and the site profile's name (like restaurant or nonprofit), \`starter-app\` for the starter app, or \`none\`. Nothing about the site's owner, visitors, plugins or theme.
- **What it doesn't do:** it sends nothing, stores nothing, sets no cookies and tracks no one.
- **Why it's there:** these tags can be counted in public web crawls like HTTP Archive to see whether the guide works and which site types need fixing.
- **It respects your choices:** if your site hides WordPress's own generator tag, this tag stays hidden too.
- **How to remove it:** delete the file. You'll find it in your dashboard under Plugins, Must-Use, as "Agent Guide Blueprint."
`;

for ( const section of NAV ) {
	for ( const p of section.pages ) {
		const doc = p.landing ? { body: `# ${ SITE_NAME }\n\n${ manifest.files[ 0 ].description }\n\nPublished by WordPress.org. Agents: start with [skill.md](${ BASE }guide/skill.md), or read the whole guide in one file, [llms-full.txt](${ BASE }guide/llms-full.txt). People: every page below is the same guide, formatted for reading.\n${ blueprintFileNote }` } : p.path ? readDoc( p.path ) : { body: readFileSync( p.src, 'utf8' ) };
		let { html } = markdown( doc.body );
		if ( p.meta ) {
			const raw = relative( dirname( p.out ), 'guide/' + p.path + '.txt' );
			html = html.replace( /^<h1[^>]*>.*?<\/h1>/, ( h1 ) => `${ h1 }\n<p class="lede">${ esc( p.meta.description ) }</p>\n<p class="meta">Verified against WordPress ${ esc( p.meta.verified_against ) } · updated ${ esc( p.meta.updated ) } · ${ p.meta.bytes.toLocaleString( 'en-US' ) } bytes (~${ p.meta.approx_tokens.toLocaleString( 'en-US' ) } tokens) · <a href="${ esc( raw ) }">raw Markdown agents read</a></p>` );
		}
		if ( ( p.out === 'index.html' && ! p.landing ) || p.path === 'starters/starter-app/README.md' ) {
			html = html.replace( /^(<h1[^>]*>.*?<\/h1>(\n<p class="lede">.*?<\/p>\n<p class="meta">.*?<\/p>)?)/s, ( m ) => m + '\n' + tryBox );
		}
		if ( p.out === 'index.html' ) {
			const rows = manifest.files.map( ( f ) => `<tr><td><a href="guide/${ esc( f.path.replace( /\.md$/, '.html' ) ) }">${ esc( f.path ) }</a></td><td>${ esc( f.description ) }</td><td>${ ( f.bytes / 1024 ).toFixed( 1 ) } KB</td></tr>` ).join( '' );
			html += `\n<h2 id="every-file">Every file</h2>\n<p>Generated from <a href="guide/manifest.json">manifest.json</a>. The whole guide as one file: <a href="guide/llms-full.txt">llms-full.txt</a>.</p>\n<div class="table files"><table><thead><tr><th scope="col">File</th><th scope="col">What it answers</th><th scope="col">Size</th></tr></thead><tbody>${ rows }</tbody></table></div>`;
		}
		const file = join( OUT, p.out );
		mkdirSync( dirname( file ), { recursive: true } );
		writeFileSync( file, page( p, html ) );
	}
}

// Raw files, exactly as agents will get them. Hosts that render .md or block .php get a .txt copy.
// The public site also keeps the .md files, because the guide's own links point at them.
cpSync( GUIDE, join( OUT, 'guide' ), { recursive: true, filter: ( src ) => ! ( BASE ? /\.(html|php)$|_template\.md$/ : /\.(html|md|php)$/ ).test( src ) } );
for ( const f of manifest.files ) {
	writeFileSync( join( OUT, 'guide', f.path + '.txt' ), readFileSync( join( GUIDE, f.path ) ) );
}
for ( const f of [ 'starters/starter-app/starter-app.php', 'starters/starter-app/includes/account.php' ] ) {
	writeFileSync( join( OUT, 'guide', f + '.txt' ), readFileSync( join( GUIDE, f ) ) );
}
writeFileSync( join( OUT, '404.html' ), page( { out: '404.html', title: 'Not found' }, '<h1>Not found</h1><p><a href="/">Back to the overview</a></p>' ) );

if ( BASE ) {
	const pages = NAV.flatMap( ( s ) => s.pages );
	const today = manifest.generated;

	// sitemap.xml: every page and its last-updated date, so crawlers find them all.
	const entries = pages.map( ( p ) => `<url><loc>${ esc( url( p.out ) ) }</loc><lastmod>${ p.meta?.updated || today }</lastmod></url>` );
	writeFileSync( join( OUT, 'sitemap.xml' ), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ entries.join( '\n' ) }\n</urlset>\n` );

	// robots.txt: welcome every crawler, AI crawlers by name, and point them at the sitemap.
	// It only works at the root of a domain. Under someone else's domain, send these lines to its owners.
	const bots = [ 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'CCBot' ];
	writeFileSync( join( OUT, 'robots.txt' ), [ ...bots.map( ( b ) => `User-agent: ${ b }\nAllow: /\n` ), 'User-agent: *\nAllow: /\n', `Sitemap: ${ BASE }sitemap.xml`, '' ].join( '\n' ) );

	// llms.txt: a short index for AI tools (llmstxt.org format): name, summary, then links to the raw Markdown.
	const groups = NAV.filter( ( s ) => s.pages.some( ( p ) => p.path ) ).map( ( s ) => `## ${ s.group }\n\n${ s.pages.map( ( p ) => `- [${ p.title }](${ BASE }guide/${ p.path }): ${ p.meta.description }` ).join( '\n' ) }` );
	writeFileSync( join( OUT, 'llms.txt' ), [ `# ${ SITE_NAME }`, `> ${ manifest.files[ 0 ].description }`, `Published by WordPress.org. WordPress stable ${ manifest.wordpress.stable }. Start with [skill.md](${ BASE }guide/skill.md). The whole guide in one file: [llms-full.txt](${ BASE }guide/llms-full.txt). Machine index: [manifest.json](${ BASE }guide/manifest.json).`, ...groups, '' ].join( '\n\n' ) );
	console.log( `Public site written to ${ OUT } for ${ BASE } (${ pages.length } pages, sitemap.xml, robots.txt, llms.txt)` );
} else {
	console.log( `Review site written to ${ OUT }` );
}
