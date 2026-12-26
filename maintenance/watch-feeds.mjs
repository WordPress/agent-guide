// Watches the official sources for WordPress changes and lists which guide files to review.
// Writes maintenance/state/update-report.md when there is something new. The report is what a
// person works from. It never edits the guide itself.
// Usage: node maintenance/watch-feeds.mjs          report items not seen before
//        node maintenance/watch-feeds.mjs --init   mark everything current as seen (first run)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { STATE, guideFiles, readDoc } from './lib.mjs';

const SOURCES = [
	{ name: 'Core dev notes', type: 'rss', url: 'https://make.wordpress.org/core/tag/dev-notes/feed/' },
	{ name: 'Release field guides', type: 'rss', url: 'https://make.wordpress.org/core/tag/field-guide/feed/' },
	{ name: 'WordPress releases', type: 'rss', url: 'https://wordpress.org/news/category/releases/feed/' },
	{ name: 'Gutenberg releases', type: 'github', url: 'https://api.github.com/repos/WordPress/gutenberg/releases?per_page=10' },
	{ name: 'WordPress agent skills', type: 'commits', url: 'https://api.github.com/repos/WordPress/agent-skills/commits?per_page=10' },
	{ name: 'Playground releases', type: 'github', url: 'https://api.github.com/repos/WordPress/wordpress-playground/releases?per_page=5' },
];

const init = process.argv.includes( '--init' );
const seenPath = join( STATE, 'seen.json' );
const seen = new Set( existsSync( seenPath ) ? JSON.parse( readFileSync( seenPath, 'utf8' ) ) : [] );

const decode = ( s ) => s.replace( /<!\[CDATA\[|\]\]>/g, '' ).replace( /&#(\d+);/g, ( _, n ) => String.fromCharCode( n ) ).replace( /&amp;/g, '&' ).trim();

async function fetchItems( source ) {
	const res = await fetch( source.url, { headers: { 'User-Agent': 'wordpress-agent-guide-watch' } } );
	if ( source.type === 'commits' ) {
		// Skill changes land as commits, not releases. The first line of the message is the title.
		return ( await res.json() ).map( ( c ) => ( { id: c.html_url, title: c.commit.message.split( '\n' )[ 0 ], link: c.html_url, text: c.commit.message.slice( 0, 4000 ) } ) );
	}
	if ( source.type === 'github' ) {
		return ( await res.json() ).map( ( r ) => ( { id: r.html_url, title: r.name || r.tag_name, link: r.html_url, text: ( r.body || '' ).slice( 0, 4000 ) } ) );
	}
	const xml = await res.text();
	return [ ...xml.matchAll( /<item>([\s\S]*?)<\/item>/g ) ].map( ( [ , item ] ) => {
		const get = ( tag ) => decode( ( item.match( new RegExp( `<${ tag }[^>]*>([\\s\\S]*?)</${ tag }>` ) ) || [] )[ 1 ] || '' );
		const tags = [ ...item.matchAll( /<category>([\s\S]*?)<\/category>/g ) ].map( ( m ) => decode( m[ 1 ] ) );
		return { id: get( 'guid' ) || get( 'link' ), title: get( 'title' ), link: get( 'link' ), text: tags.join( ' ' ) + ' ' + get( 'description' ) };
	} );
}

// Map each guide file to its `covers` tags, to suggest which files a change affects.
const docs = guideFiles().map( ( p ) => readDoc( p ) ).filter( ( d ) => Array.isArray( d.meta.covers ) );
function affected( item ) {
	const hay = ( item.title + ' ' + item.text ).toLowerCase();
	return docs.filter( ( d ) => d.meta.covers.some( ( tag ) => tag.length > 3 && hay.includes( tag.replace( /-/g, ' ' ) ) ) ).map( ( d ) => d.path );
}

const sections = [];
for ( const source of SOURCES ) {
	let items;
	try {
		items = await fetchItems( source );
	} catch ( e ) {
		sections.push( `## ${ source.name }\n\nCould not fetch ${ source.url } (${ e.message }).` );
		continue;
	}
	const fresh = items.filter( ( i ) => i.id && ! seen.has( i.id ) );
	fresh.forEach( ( i ) => seen.add( i.id ) );
	if ( init || ! fresh.length ) continue;
	sections.push( `## ${ source.name }\n\n` + fresh.map( ( i ) => {
		const files = affected( i );
		return `- [${ i.title }](${ i.link })\n  - Review: ${ files.length ? files.map( ( f ) => '`' + f + '`' ).join( ', ' ) : 'no tagged file matched; check whether the guide should cover this' }`;
	} ).join( '\n' ) );
}

writeFileSync( seenPath, JSON.stringify( [ ...seen ], null, 0 ) + '\n' );
if ( init ) {
	console.log( `Marked ${ seen.size } items as seen.` );
} else if ( sections.length ) {
	const report = `# Guide update report\n\nGenerated ${ new Date().toISOString().slice( 0, 10 ) }. New items from official sources, with the guide files whose \`covers\` tags match. Update those files, set \`verified_against\` and \`updated\`, then run the checks.\n\n${ sections.join( '\n\n' ) }\n`;
	writeFileSync( join( STATE, 'update-report.md' ), report );
	console.log( report );
} else {
	console.log( 'Nothing new.' );
}
