// Shared helpers for the maintenance scripts. No dependencies: Node 20+ only.
import { mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath( new URL( '..', import.meta.url ) );
export const GUIDE = join( ROOT, 'guide' );
export const STATE = join( ROOT, 'maintenance', 'state' );
mkdirSync( STATE, { recursive: true } ); // Not in the repo, so create it on first use.

// Every Markdown file in the guide, as paths relative to guide/.
export function guideFiles( dir = GUIDE ) {
	const out = [];
	for ( const name of readdirSync( dir ) ) {
		const full = join( dir, name );
		if ( statSync( full ).isDirectory() ) {
			out.push( ...guideFiles( full ) );
		} else if ( name.endsWith( '.md' ) ) {
			out.push( relative( GUIDE, full ) );
		}
	}
	return out.sort();
}

// Reads the small YAML subset the guide's front matter uses: `key: value` and `key: [a, b]`.
export function readDoc( path ) {
	const text = readFileSync( join( GUIDE, path ), 'utf8' );
	const match = text.match( /^---\n([\s\S]*?)\n---\n/ );
	const meta = {};
	if ( match ) {
		for ( const line of match[ 1 ].split( '\n' ) ) {
			const kv = line.match( /^(\w+):\s*(.*)$/ );
			if ( ! kv ) continue;
			let value = kv[ 2 ].trim();
			if ( value.startsWith( '[' ) ) {
				value = value.slice( 1, -1 ).split( ',' ).map( ( v ) => v.trim().replace( /^"|"$/g, '' ) ).filter( Boolean );
			} else {
				value = value.replace( /^"|"$/g, '' );
			}
			meta[ kv[ 1 ] ] = value;
		}
	}
	return { path, text, meta, body: match ? text.slice( match[ 0 ].length ) : text };
}

// Removes fenced code blocks so example URLs inside code aren't treated as links.
export function stripCode( text ) {
	return text.replace( /```[\s\S]*?```/g, '' ).replace( /`[^`\n]*`/g, '' );
}

// GitHub-style heading anchor: each space becomes a hyphen, so "A / B" gives "a--b".
export function slug( heading ) {
	return heading.toLowerCase().trim().replace( /[^\p{L}\p{N}_\s-]/gu, '' ).replace( /\s/g, '-' );
}
