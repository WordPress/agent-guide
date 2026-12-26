/* Starter App (reading log): the client. Plain JavaScript, no build step. */
( function () {
	const { __ } = wp.i18n;
	const cfg = window.starterApp;
	const root = document.getElementById( 'shelves' );
	const form = document.getElementById( 'add-form' );
	const input = document.getElementById( 'add-title' );
	const authorInput = document.getElementById( 'add-author' );
	const status = document.getElementById( 'status' );
	// One offline copy per person, so a shared device never shows someone else's books.
	const LOCAL_KEY = 'books-' + cfg.userId;

	// A tiny IndexedDB store for the offline copy. The server stays the source of truth.
	const db = new Promise( ( resolve, reject ) => {
		const req = indexedDB.open( 'starter-app', 1 );
		req.onupgradeneeded = () => req.result.createObjectStore( 'kv' );
		req.onsuccess = () => resolve( req.result );
		req.onerror = () => reject( req.error );
	} );

	async function saveLocal( key, value ) {
		const d = await db;
		return new Promise( ( resolve, reject ) => {
			const tx = d.transaction( 'kv', 'readwrite' );
			tx.objectStore( 'kv' ).put( value, key );
			tx.oncomplete = resolve;
			tx.onerror = () => reject( tx.error );
		} );
	}

	async function loadLocal( key ) {
		const d = await db;
		return new Promise( ( resolve, reject ) => {
			const req = d.transaction( 'kv' ).objectStore( 'kv' ).get( key );
			req.onsuccess = () => resolve( req.result );
			req.onerror = () => reject( req.error );
		} );
	}

	async function api( path, options = {} ) {
		const headers = { 'Content-Type': 'application/json', 'X-WP-Nonce': cfg.nonce };
		// Some hosts, firewalls and proxies block PATCH and DELETE or drop their body.
		// WordPress accepts them as POST with this header (the same thing apiFetch does).
		if ( options.method === 'PATCH' || options.method === 'DELETE' ) {
			headers[ 'X-HTTP-Method-Override' ] = options.method;
			options = { ...options, method: 'POST' };
		}
		const res = await fetch( cfg.restUrl + path, {
			...options,
			credentials: 'same-origin',
			headers,
		} );
		if ( ! res.ok ) {
			// Keep WordPress's own explanation ("rating must be between 0 and 5") so the
			// person sees why, instead of a generic failure.
			const body = await res.json().catch( () => ( {} ) );
			// For bad fields WordPress puts the specific reason per field in data.params.
			const detail = body.data && body.data.params ? Object.values( body.data.params )[ 0 ] : '';
			const error = new Error( detail || body.message || 'HTTP ' + res.status );
			error.code = body.code;
			error.fromServer = true;
			throw error;
		}
		return res.status === 204 ? null : res.json();
	}

	let books = [];

	function setStatus( text ) {
		status.textContent = text;
	}

	// The three shelves, in reading order. Labels are translated; the keys are what the API stores.
	const SHELVES = [
		{ key: 'want', label: __( 'Want to read', 'starter-app' ) },
		{ key: 'reading', label: __( 'Reading', 'starter-app' ) },
		{ key: 'finished', label: __( 'Finished', 'starter-app' ) },
	];

	function el( tag, props = {}, ...children ) {
		const node = Object.assign( document.createElement( tag ), props );
		node.append( ...children );
		return node;
	}

	function renderBook( book ) {
		// Everything below sets textContent or value, never innerHTML, so book text can't run as markup.
		const title = el( 'strong', { textContent: book.title } );
		const by = el( 'span', { className: 'by', textContent: book.author ? __( 'by', 'starter-app' ) + ' ' + book.author : '' } );

		const select = el( 'select', { value: book.status } );
		select.setAttribute( 'aria-label', __( 'Status', 'starter-app' ) );
		SHELVES.forEach( ( s ) => select.append( el( 'option', { value: s.key, textContent: s.label, selected: s.key === book.status } ) ) );
		select.addEventListener( 'change', () => update( book.id, { status: select.value } ) );

		const stars = el( 'span', { className: 'stars', role: 'group' } );
		stars.setAttribute( 'aria-label', __( 'Rating', 'starter-app' ) );
		for ( let n = 1; n <= 5; n++ ) {
			const star = el( 'button', { type: 'button', className: n <= book.rating ? 'star on' : 'star', textContent: n <= book.rating ? '\u2605' : '\u2606' } );
			star.setAttribute( 'aria-label', n + ' / 5' );
			star.setAttribute( 'aria-pressed', String( n <= book.rating ) );
			// Tapping the current rating again clears it back to "not rated".
			star.addEventListener( 'click', () => update( book.id, { rating: n === book.rating ? 0 : n } ) );
			stars.append( star );
		}

		const note = el( 'textarea', { rows: 2, maxLength: 2000, value: book.note, placeholder: __( 'Notes', 'starter-app' ) } );
		note.setAttribute( 'aria-label', __( 'Notes', 'starter-app' ) );
		note.addEventListener( 'change', () => update( book.id, { note: note.value } ) );

		const del = el( 'button', { type: 'button', className: 'delete', textContent: __( 'Delete', 'starter-app' ) } );
		// Two taps to delete, confirmed in the page itself. Browser popups like confirm()
		// are blocked in sandboxed frames and some app wrappers, where they silently say no.
		let armed = false;
		let disarm;
		del.addEventListener( 'click', () => {
			if ( armed ) {
				clearTimeout( disarm );
				remove( book.id );
				return;
			}
			armed = true;
			del.textContent = __( 'Tap again to delete', 'starter-app' );
			del.classList.add( 'armed' );
			disarm = setTimeout( () => {
				armed = false;
				del.textContent = __( 'Delete', 'starter-app' );
				del.classList.remove( 'armed' );
			}, 4000 );
		} );

		return el( 'li', {}, el( 'div', { className: 'book-head' }, title, by ), el( 'div', { className: 'book-controls' }, select, stars, del ), note );
	}

	function render() {
		const shelves = SHELVES.map( ( shelf ) => {
			const mine = books.filter( ( b ) => b.status === shelf.key );
			if ( ! mine.length ) {
				return null;
			}
			return el( 'section', {}, el( 'h2', { textContent: shelf.label } ), el( 'ul', { className: 'books' }, ...mine.map( renderBook ) ) );
		} ).filter( Boolean );
		root.replaceChildren( ...shelves );
	}

	async function refresh() {
		try {
			books = await api( 'books' );
			await saveLocal( LOCAL_KEY, books );
			setStatus( '' );
		} catch ( e ) {
			// Keep the saved copy. Never replace it with nothing because a request failed.
			const saved = await loadLocal( LOCAL_KEY );
			if ( saved ) {
				books = saved;
			}
			setStatus(
				navigator.onLine
					? __( 'Could not reach the server.', 'starter-app' )
					: __( 'Offline: showing your saved copy.', 'starter-app' )
			);
		}
		render();
	}

	// Say what actually went wrong. Each case needs a different fix from the person.
	function explain( e ) {
		if ( e.code === 'rest_cookie_invalid_nonce' ) {
			setStatus( __( 'Your session expired. Reload the page to keep going.', 'starter-app' ) );
		} else if ( e.fromServer ) {
			setStatus( __( 'That change did not save:', 'starter-app' ) + ' ' + e.message );
		} else {
			setStatus( __( 'That change did not save. Check your connection and try again.', 'starter-app' ) );
		}
	}

	async function run( action ) {
		try {
			await action();
			await refresh();
		} catch ( e ) {
			explain( e );
		}
	}

	function update( id, changes ) {
		return run( () => api( 'books/' + id, { method: 'PATCH', body: JSON.stringify( changes ) } ) );
	}

	function remove( id ) {
		return run( () => api( 'books/' + id, { method: 'DELETE' } ) );
	}

	form.addEventListener( 'submit', ( event ) => {
		event.preventDefault();
		const title = input.value.trim();
		if ( ! title ) {
			return;
		}
		// The client creates the ID, so retrying a create never makes a duplicate.
		const body = JSON.stringify( { id: crypto.randomUUID(), title, author: authorInput.value.trim() } );
		run( async () => {
			await api( 'books', { method: 'POST', body } );
			input.value = '';
			authorInput.value = '';
		} );
	} );

	window.addEventListener( 'online', refresh );

	// Wipes this device's offline copy and cached app files, so the next person to use
	// the browser can't open the app offline and see these books.
	async function wipeLocal() {
		try {
			( await db ).close();
			indexedDB.deleteDatabase( 'starter-app' );
			const keys = await caches.keys();
			await Promise.all( keys.filter( ( k ) => k.startsWith( 'starter-app-' ) ).map( ( k ) => caches.delete( k ) ) );
		} catch ( e ) {
			// Never block logging out or deleting the account because cleanup failed.
		}
	}

	const logout = document.getElementById( 'logout' );
	logout.addEventListener( 'click', async ( event ) => {
		event.preventDefault();
		await wipeLocal();
		// Use the link's own address. It carries the logout nonce, which the browser has
		// already decoded from the HTML (a copy passed through JSON would still say &amp;).
		window.location.href = logout.href;
	} );

	/* ---- Account screen ---------------------------------------------------------
	 * App users never see wp-admin, so everything from the Profile page is here:
	 * name, email, password, other devices, data download and account deletion. */
	const $ = ( id ) => document.getElementById( id );
	const booksView = $( 'books-view' );
	const accountView = $( 'account-view' );

	function showAccount( account ) {
		$( 'account-username' ).textContent = account.username;
		$( 'profile-name' ).value = account.display_name;
		$( 'account-email' ).textContent = account.email;
		const pending = $( 'pending-email' );
		pending.hidden = ! account.pending_email;
		pending.textContent = account.pending_email
			? __( 'Waiting for you to confirm:', 'starter-app' ) + ' ' + account.pending_email
			: '';
		$( 'delete-fields' ).hidden = ! account.can_delete;
		$( 'delete-staff' ).hidden = account.can_delete;
	}

	// #account in the address shows the account screen, so the back button works.
	async function route() {
		const onAccount = window.location.hash === '#account';
		accountView.hidden = ! onAccount;
		booksView.hidden = onAccount;
		$( 'nav-account' ).setAttribute( 'aria-current', onAccount ? 'page' : 'false' );
		$( 'nav-books' ).setAttribute( 'aria-current', onAccount ? 'false' : 'page' );
		if ( onAccount ) {
			try {
				showAccount( await api( 'account' ) );
			} catch ( e ) {
				explain( e );
			}
		}
	}
	window.addEventListener( 'hashchange', route );

	// Runs one account action, shows the outcome, and clears the password boxes either way.
	async function accountAction( event, action, done ) {
		event.preventDefault();
		const form = event.target.closest( 'form' );
		try {
			const result = await action();
			setStatus( done );
			if ( result && result.username ) {
				showAccount( result );
			}
			return result;
		} catch ( e ) {
			explain( e );
		} finally {
			if ( form ) {
				form.querySelectorAll( 'input[type=password]' ).forEach( ( field ) => ( field.value = '' ) );
			}
		}
	}

	const send = ( path, method, data ) => api( path, { method, body: data ? JSON.stringify( data ) : undefined } );

	$( 'profile-form' ).addEventListener( 'submit', ( event ) =>
		accountAction( event, () => send( 'account', 'PATCH', { display_name: $( 'profile-name' ).value.trim() } ), __( 'Name saved.', 'starter-app' ) )
	);

	$( 'email-form' ).addEventListener( 'submit', async ( event ) => {
		const email = $( 'email-new' ).value.trim();
		const result = await accountAction(
			event,
			() => send( 'account/email', 'POST', { email, password: $( 'email-password' ).value } ),
			__( 'Check your inbox at the new address and open the link to finish.', 'starter-app' )
		);
		if ( result ) {
			$( 'email-new' ).value = '';
		}
	} );

	$( 'password-form' ).addEventListener( 'submit', async ( event ) => {
		if ( $( 'password-new' ).value !== $( 'password-confirm' ).value ) {
			event.preventDefault();
			setStatus( __( 'The two new passwords do not match.', 'starter-app' ) );
			return;
		}
		const result = await accountAction(
			event,
			() => send( 'account/password', 'POST', { password: $( 'password-current' ).value, new_password: $( 'password-new' ).value } ),
			__( 'Password changed. Reloading…', 'starter-app' )
		);
		// The old page's security token belonged to the old session.
		if ( result && result.reload ) {
			setTimeout( () => window.location.reload(), 1200 );
		}
	} );

	$( 'signout-others' ).addEventListener( 'click', ( event ) =>
		accountAction( event, () => send( 'account/sessions', 'DELETE' ), __( 'Signed out on all your other devices.', 'starter-app' ) )
	);

	$( 'export' ).addEventListener( 'click', ( event ) =>
		accountAction(
			event,
			async () => {
				const data = await api( 'account/export' );
				// Build the file in the browser and hand it to the person.
				const url = URL.createObjectURL( new Blob( [ JSON.stringify( data, null, 2 ) ], { type: 'application/json' } ) );
				const link = Object.assign( document.createElement( 'a' ), { href: url, download: 'reading-log-' + data.exported_at.slice( 0, 10 ) + '.json' } );
				document.body.append( link );
				link.click();
				link.remove();
				setTimeout( () => URL.revokeObjectURL( url ), 1000 );
			},
			__( 'Your data was downloaded.', 'starter-app' )
		)
	);

	// Deleting needs the password plus a second tap, confirmed in the page (no popups).
	const deleteButton = $( 'delete-account' );
	let deleteArmed = false;
	$( 'delete-form' ).addEventListener( 'submit', async ( event ) => {
		event.preventDefault();
		if ( ! deleteArmed ) {
			deleteArmed = true;
			deleteButton.textContent = __( 'Tap again to delete everything', 'starter-app' );
			setTimeout( () => {
				deleteArmed = false;
				deleteButton.textContent = __( 'Delete my account', 'starter-app' );
			}, 5000 );
			return;
		}
		const result = await accountAction(
			event,
			() => send( 'account', 'DELETE', { password: $( 'delete-password' ).value } ).then( () => true ),
			__( 'Your account was deleted.', 'starter-app' )
		);
		if ( result ) {
			await wipeLocal();
			window.location.href = cfg.homeUrl;
		}
	} );

	if ( cfg.notice ) {
		// Drop the one-time key from the address, so a reload doesn't try it again.
		window.history.replaceState( null, '', cfg.scope + '#account' );
	}

	if ( 'serviceWorker' in navigator ) {
		navigator.serviceWorker.register( cfg.sw, { scope: cfg.scope } );
	}

	// iPhone and iPad have no install prompt, so show a hint until installed.
	const isIOS = /iPad|iPhone|iPod/.test( navigator.userAgent ) || ( navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1 );
	if ( isIOS && ! navigator.standalone ) {
		document.getElementById( 'install-hint' ).hidden = false;
	}

	// Load the books and the current screen, then show any message from the server
	// (for example "Your email address is updated.") so nothing clears it.
	Promise.all( [ refresh(), route() ] ).then( () => cfg.notice && setStatus( cfg.notice ) );
} )();
