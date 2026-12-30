// Builds guide/manifest.json and guide/llms-full.txt, and enforces size and metadata rules.
// Usage: node maintenance/build.mjs        (exit code 1 if any rule fails)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { GUIDE, guideFiles, readDoc } from './lib.mjs';

const LIMITS = { 'skill.md': 8 * 1024, default: 16 * 1024 }; // bytes. ~2k and ~4k tokens.
const REQUIRED = [ 'description', 'covers', 'verified_against', 'updated' ];

// Reading order for llms-full.txt: entry, intents, core, apps, starter, sites.
const ORDER = [ 'skill.md', 'intents.md', 'core/', 'apps/overview.md', 'apps/', 'starters/', 'sites/index.md', 'sites/' ];
const rank = ( p ) => {
	const i = ORDER.findIndex( ( o ) => ( o.endsWith( '/' ) ? p.startsWith( o ) : p === o ) );
	return i === -1 ? ORDER.length : i;
};

const facts = JSON.parse( readFileSync( join( GUIDE, 'facts.json' ), 'utf8' ) );
const errors = [];
const files = [];

const paths = guideFiles()
	.filter( ( p ) => ! p.endsWith( '_template.md' ) )
	.sort( ( a, b ) => rank( a ) - rank( b ) || a.localeCompare( b ) );

for ( const path of paths ) {
	const doc = readDoc( path );
	const bytes = Buffer.byteLength( doc.text );
	const limit = LIMITS[ path ] || LIMITS.default;
	if ( bytes > limit ) errors.push( `${ path }: ${ bytes } bytes, limit ${ limit }` );
	// Values that open with a quote must also close with it, or strict YAML parsers reject the file.
	for ( const line of ( doc.text.match( /^---\n([\s\S]*?)\n---/ ) || [ '', '' ] )[ 1 ].split( '\n' ) ) {
		const v = ( line.match( /^\w+:\s*(.*)$/ ) || [] )[ 1 ] || '';
		if ( /^["']/.test( v ) && ! new RegExp( `^${ v[ 0 ] }[^${ v[ 0 ] }]*${ v[ 0 ] }$` ).test( v ) ) errors.push( `${ path }: front matter value is not valid YAML: ${ line }` );
	}
	for ( const key of REQUIRED ) {
		if ( ! doc.meta[ key ] ) errors.push( `${ path }: missing frontmatter "${ key }"` );
	}
	files.push( {
		path,
		title: doc.meta.title || doc.meta.name,
		description: doc.meta.description,
		covers: doc.meta.covers || [],
		verified_against: doc.meta.verified_against,
		updated: doc.meta.updated,
		bytes,
		approx_tokens: Math.round( bytes / 4 ),
		body: doc.body,
	} );
}

const manifest = {
	name: 'WordPress guide for agents',
	entry: 'skill.md',
	full_text: 'llms-full.txt',
	wordpress: facts.wordpress,
	generated: new Date().toISOString().slice( 0, 10 ),
	files: files.map( ( { body, ...rest } ) => rest ),
};
writeFileSync( join( GUIDE, 'manifest.json' ), JSON.stringify( manifest, null, 2 ) + '\n' );

// Links to files that aren't in the full text get a full URL, so an agent that can't browse can still share them.
const RAW = 'https://raw.githubusercontent.com/WordPress/agent-guide/trunk/guide/';
const included = new Set( files.map( ( f ) => f.path ) );
const linkFiles = ( f ) =>
	f.body.replace( /\]\(([^)\s#]+)(#[^)\s]*)?\)/g, ( match, target, anchor = '' ) => {
		if ( /^([a-z]+:|\/)/i.test( target ) ) return match;
		const resolved = posix.normalize( posix.join( posix.dirname( f.path ), target ) );
		return included.has( resolved ) ? match : `](${ RAW }${ resolved }${ anchor })`;
	} );

const full = [
	'# WordPress guide for agents (full text)',
	`Generated ${ manifest.generated }. WordPress stable ${ facts.wordpress.stable }. Each section below is one file of the guide; links are relative to the file named above the section.`,
	...files.map( ( f ) => `\n\n<!-- file: ${ f.path } -->\n\n${ linkFiles( f ).trim() }` ),
].join( '\n' );
writeFileSync( join( GUIDE, 'llms-full.txt' ), full + '\n' );

const total = files.reduce( ( n, f ) => n + f.bytes, 0 );
console.log( `${ files.length } files, ${ Math.round( total / 1024 ) } KB (~${ Math.round( total / 4 / 1000 ) }k tokens). Largest:` );
for ( const f of [ ...files ].sort( ( a, b ) => b.bytes - a.bytes ).slice( 0, 3 ) ) {
	console.log( `  ${ f.path }  ${ f.bytes } bytes` );
}
if ( errors.length ) {
	console.error( '\nProblems:\n  ' + errors.join( '\n  ' ) );
	process.exit( 1 );
}
console.log( 'OK: manifest.json and llms-full.txt written.' );
