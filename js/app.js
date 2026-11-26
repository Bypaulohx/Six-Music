(function (SixMusic) {
    const { catalog, ui } = SixMusic;
    const storageKey = 'six-music-playlists';

    const elements = {
        sidebar: document.getElementById('sidebar'),
        backdrop: document.querySelector('.sidebar-backdrop'),
        menuButton: document.querySelector('.menu-button'),
        main: document.querySelector('.main'),
        search: document.getElementById('search'),
        clearSearch: document.querySelector('.search-clear'),
        artistsGrid: document.getElementById('artists-grid'),
        albumsGrid: document.getElementById('albums-grid'),
        artistsEmpty: document.getElementById('artists-empty'),
        albumsEmpty: document.getElementById('albums-empty'),
        artistsCount: document.getElementById('artists-count'),
        albumsCount: document.getElementById('albums-count'),
        playlistForm: document.getElementById('playlist-form'),
        playlistName: document.getElementById('playlist-name'),
        playlistList: document.getElementById('playlist-list'),
        playlistCount: document.getElementById('playlist-count'),
        podcastList: document.getElementById('podcast-list'),
        banner: document.getElementById('premium-banner'),
        toast: document.getElementById('toast'),
        year: document.getElementById('year')
    };

    const state = {
        playlists: readPlaylists(),
        toastTimer: null
    };

    function readPlaylists() {
        try {
            const stored = JSON.parse(localStorage.getItem(storageKey));
            return Array.isArray(stored) ? stored : [];
        } catch {
            return [];
        }
    }

    function savePlaylists() {
        try {
            localStorage.setItem(storageKey, JSON.stringify(state.playlists));
        } catch {
            return;
        }
    }

    function normalize(value) {
        return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function filterItems(items, query) {
        if (!query) return items;

        const term = normalize(query);
        return items.filter((item) => normalize(`${item.name} ${item.artist || ''}`).includes(term));
    }

    function renderCatalog() {
        const query = elements.search.value.trim();
        const artists = filterItems(catalog.artists, query);
        const albums = filterItems(catalog.albums, query);

        ui.renderCards(elements.artistsGrid, artists, 'artist');
        ui.renderCards(elements.albumsGrid, albums, 'album');

        elements.artistsCount.textContent = `${artists.length} ${artists.length === 1 ? 'artista' : 'artistas'}`;
        elements.albumsCount.textContent = `${albums.length} ${albums.length === 1 ? 'álbum' : 'álbuns'}`;
        elements.artistsEmpty.hidden = artists.length > 0;
        elements.albumsEmpty.hidden = albums.length > 0;
        elements.clearSearch.hidden = query.length === 0;
    }

    function renderPlaylists() {
        ui.renderPlaylists(elements.playlistList, state.playlists);
        elements.playlistCount.textContent = String(state.playlists.length);
    }

    function addPlaylist(name) {
        state.playlists.push({ id: String(Date.now()), name });
        savePlaylists();
        renderPlaylists();
        showToast(`Playlist "${name}" criada.`);
    }

    function removePlaylist(id) {
        const index = state.playlists.findIndex((playlist) => playlist.id === id);
        if (index < 0) return;

        const [removed] = state.playlists.splice(index, 1);
        savePlaylists();
        renderPlaylists();
        showToast(`Playlist "${removed.name}" removida.`);
    }

    function setMenu(open) {
        elements.sidebar.classList.toggle('is-open', open);
        elements.backdrop.hidden = !open;
        elements.menuButton.setAttribute('aria-expanded', String(open));
    }

    function showToast(message) {
        clearTimeout(state.toastTimer);
        elements.toast.textContent = message;
        elements.toast.hidden = false;

        requestAnimationFrame(() => elements.toast.classList.add('is-visible'));

        state.toastTimer = setTimeout(() => {
            elements.toast.classList.remove('is-visible');
            elements.toast.hidden = true;
        }, 3200);
    }

    function handleAction(action, trigger) {
        switch (action) {
            case 'home':
                elements.search.value = '';
                renderCatalog();
                setMenu(false);
                elements.main.scrollIntoView({ behavior: 'smooth' });
                break;
            case 'clear-search':
                elements.search.value = '';
                renderCatalog();
                elements.search.focus();
                break;
            case 'new-playlist':
                elements.playlistForm.hidden = false;
                elements.playlistName.focus();
                break;
            case 'cancel-playlist':
                elements.playlistForm.reset();
                elements.playlistForm.hidden = true;
                break;
            case 'toggle-playlists': {
                const list = document.getElementById(trigger.getAttribute('aria-controls'));
                const expanded = trigger.getAttribute('aria-expanded') === 'true';
                list.hidden = expanded;
                trigger.setAttribute('aria-expanded', String(!expanded));
                break;
            }
            case 'toggle-podcasts': {
                const list = document.getElementById(trigger.getAttribute('aria-controls'));
                const expanded = trigger.getAttribute('aria-expanded') === 'true';
                list.hidden = expanded;
                trigger.setAttribute('aria-expanded', String(!expanded));
                trigger.textContent = expanded ? 'Explorar podcast' : 'Ocultar podcast';
                break;
            }
            case 'open-menu':
                setMenu(true);
                break;
            case 'close-menu':
                setMenu(false);
                break;
            case 'dismiss-banner':
                elements.banner.hidden = true;
                document.body.classList.remove('has-banner');
                break;
            case 'premium':
                showToast('O cadastro do Premium ainda não está disponível neste projeto de estudo.');
                break;
        }
    }

    document.addEventListener('click', (event) => {
        const actionElement = event.target.closest('[data-action]');
        if (actionElement) {
            handleAction(actionElement.dataset.action, actionElement);
            return;
        }

        const removeButton = event.target.closest('[data-remove]');
        if (removeButton) {
            removePlaylist(removeButton.dataset.remove);
            return;
        }

        const card = event.target.closest('.card');
        if (card) {
            showToast(`Prévia de ${card.dataset.title} indisponível neste projeto de estudo.`);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        setMenu(false);
        elements.playlistForm.hidden = true;
    });

    elements.search.addEventListener('input', renderCatalog);

    elements.playlistForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const name = elements.playlistName.value.trim();
        if (!name) return;

        addPlaylist(name);
        elements.playlistForm.reset();
        elements.playlistForm.hidden = true;
    });

    renderCatalog();
    renderPlaylists();
    ui.renderPodcasts(elements.podcastList, catalog.podcasts);
    elements.year.textContent = String(new Date().getFullYear());
})(window.SixMusic);
