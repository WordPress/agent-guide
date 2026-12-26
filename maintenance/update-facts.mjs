// Refreshes guide/facts.json from the official WordPress version API. Pure data: safe to merge automatically.
// Usage: node maintenance/update-facts.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { GUIDE } from './lib.mjs';

const API = 'https://api.wordpress.org/core/version-check/1.7/';
const path = join( GUIDE, 'facts.json' );
const facts = JSON.parse( readFileSync( path, 'utf8' ) );
const before = JSON.stringify( facts );

const stable = ( await fetch( API ).then( ( r ) => r.json() ) ).offers[ 0 ];
const beta = ( await fetch( API + '?channel=beta' ).then( ( r ) => r.json() ) ).offers[ 0 ];

facts.wordpress.stable = stable.version;
facts.wordpress.development = beta.version !== stable.version ? beta.version : null;
facts.php.minimum = stable.php_version;
facts.mysql.minimum = stable.mysql_version;

const { checked, ...rest } = facts;
const changed = JSON.stringify( { ...rest, checked: JSON.parse( before ).checked } ) !== before;
facts.checked = new Date().toISOString().slice( 0, 10 );
writeFileSync( path, JSON.stringify( facts, null, 2 ) + '\n' );
console.log( changed ? `Updated: WordPress ${ facts.wordpress.stable }, development ${ facts.wordpress.development }` : 'No version changes.' );
