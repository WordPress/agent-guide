/* Starter App service worker (cache name comes from the plugin VERSION in starter-app.php, so bumping it there bumps the cache): caches the app shell so the app opens offline. */
const VERSION = new URL( self.location ).searchParams.get( 'v' ) || '0';
const CACHE = 'starter-app-' + VERSION;
const SHELL = self.location.pathname.replace( /sw\.js$/, '' ); // e.g. /app/

self.addEventListener( 'install', ( event ) => {
	self.skipWaiting();
	event.waitUntil( caches.open( CACHE ).then( ( cache ) => cache.add( SHELL ) ).catch( () => {} ) );
} );

// New version: delete old caches so devices never run stale code.
self.addEventListener( 'activate', ( event ) => {
	event.waitUntil(
		caches.keys()
			.then( ( keys ) => Promise.all( keys.filter( ( k ) => k.startsWith( 'starter-app-' ) && k !== CACHE ).map( ( k ) => caches.delete( k ) ) ) )
			.then( () => self.clients.claim() )
	);
} );

function store( request, response ) {
	if ( response.ok && ! response.redirected ) {
		const copy = response.clone();
		caches.open( CACHE ).then( ( cache ) => cache.put( request, copy ) );
	}
	return response;
}

self.addEventListener( 'fetch', ( event ) => {
	const url = new URL( event.request.url );
	if ( event.request.method !== 'GET' || url.origin !== self.location.origin ) {
		return;
	}
	// Private data: always from the network. The app keeps its own offline copy.
	if ( url.pathname.includes( '/wp-json/' ) || url.searchParams.has( 'rest_route' ) ) {
		return;
	}
	// The shell: network first, cached copy when offline.
	if ( event.request.mode === 'navigate' && url.pathname.startsWith( SHELL ) ) {
		event.respondWith( fetch( event.request ).then( ( r ) => store( SHELL, r ) ).catch( () => caches.match( SHELL ) ) );
		return;
	}
	// The app's own files and the WordPress scripts it loads: cache first.
	if ( url.pathname.includes( '/starter-app/assets/' ) || url.pathname.includes( '/wp-includes/js/dist/' ) ) {
		event.respondWith( caches.match( event.request ).then( ( hit ) => hit || fetch( event.request ).then( ( r ) => store( event.request, r ) ) ) );
	}
} );
