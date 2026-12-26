// Checks every link in the guide.
// Usage: node maintenance/check-links.mjs              relative links and #anchors only (fast, offline)
//        node maintenance/check-links.mjs --external   also fetch every external URL
import { existsSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { GUIDE, guideFiles, readDoc, stripCode, slug } from './lib.mjs';

const external = process.argv.includes( '--external' );
const problems = [];
const blocked = []; // 403: the site refuses scripts, so a person has to check it in a browser.
const urls = new Map(); // url -> first file that uses it

function anchorsIn( path ) {
	const { body } = readDoc( path );
	return new Set( [ ...body.matchAll( /^#{1,6}\s+(.+)$/gm ) ].map( ( m ) => slug( m[ 1 ] ) ) );
}

for ( const path of guideFiles().filter( ( p ) => ! p.endsWith( '_template.md' ) ) ) {
	const text = stripCode( readDoc( path ).body );
	const links = [ ...text.matchAll( /\]\(([^)\s]+)\)/g ) ].map( ( m ) => m[ 1 ] );
	const bare = [ ...text.matchAll( /(?<!\]\()https?:\/\/[^\s)\]>|]+/g ) ].map( ( m ) => m[ 0 ].replace( /[.,;:]+$/, '' ) );

	for ( const link of [ ...links, ...bare ] ) {
		if ( /^https?:/.test( link ) ) {
			if ( ! urls.has( link ) ) urls.set( link, path );
			continue;
		}
		const [ file, anchor ] = link.split( '#' );
		const target = file ? normalize( join( dirname( path ), file ) ) : path;
		if ( ! existsSync( join( GUIDE, target ) ) ) {
			problems.push( `${ path }: missing file ${ link }` );
		} else if ( anchor && target.endsWith( '.md' ) && ! anchorsIn( target ).has( anchor ) ) {
			problems.push( `${ path }: missing anchor ${ link }` );
		}
	}
}

if ( external ) {
	const list = [ ...urls.keys() ];
	let next = 0;
	async function worker() {
		while ( next < list.length ) {
			const url = list[ next++ ];
			try {
				const res = await fetch( url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'wordpress-agent-guide-link-check' }, signal: AbortSignal.timeout( 20000 ) } );
				if ( res.status === 403 ) blocked.push( `${ urls.get( url ) }: ${ url }` );
				else if ( res.status >= 400 ) problems.push( `${ urls.get( url ) }: ${ res.status } ${ url }` );
			} catch ( e ) {
				problems.push( `${ urls.get( url ) }: failed ${ url } (${ e.cause?.code || e.name })` );
			}
		}
	}
	await Promise.all( Array.from( { length: 6 }, worker ) );
}

console.log( `Checked ${ guideFiles().length } files${ external ? `, ${ urls.size } external URLs` : '' }.` );
if ( blocked.length ) console.log( `Blocked for scripts (403), check in a browser:\n${ blocked.sort().join( '\n' ) }` );
if ( problems.length ) {
	console.error( problems.sort().join( '\n' ) );
	process.exit( 1 );
}
console.log( 'OK: no broken links.' );
