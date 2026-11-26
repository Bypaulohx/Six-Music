window.SixMusic = window.SixMusic || {};

(function (SixMusic) {
    function createIcon(className) {
        const icon = document.createElement('i');
        icon.className = className;
        icon.setAttribute('aria-hidden', 'true');
        return icon;
    }

    function createCard(item, type) {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `card card--${type}`;
        card.dataset.title = item.name;

        const art = document.createElement('span');
        art.className = 'card-art';

        const image = document.createElement('img');
        image.src = item.image;
        image.alt = type === 'artist' ? `Foto de ${item.name}` : `Capa do álbum ${item.name}`;
        image.loading = 'lazy';

        art.append(image, createIcon('bi bi-play-fill play-badge'));

        const info = document.createElement('span');
        info.className = 'card-info';

        const title = document.createElement('strong');
        title.className = 'card-title';
        title.textContent = item.name;

        const meta = document.createElement('span');
        meta.className = 'card-meta';
        meta.textContent = type === 'artist' ? 'Artista' : item.artist;

        info.append(title, meta);
        card.append(art, info);

        return card;
    }

    function renderCards(container, items, type) {
        const fragment = document.createDocumentFragment();
        items.forEach((item) => fragment.append(createCard(item, type)));
        container.replaceChildren(fragment);
    }

    function renderPlaylists(container, playlists) {
        if (!playlists.length) {
            container.replaceChildren();
            return;
        }

        const fragment = document.createDocumentFragment();

        playlists.forEach((playlist) => {
            const item = document.createElement('li');
            item.className = 'playlist-item';

            const name = document.createElement('span');
            name.textContent = playlist.name;
            name.title = playlist.name;

            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'playlist-remove';
            remove.dataset.remove = playlist.id;
            remove.setAttribute('aria-label', `Remover playlist ${playlist.name}`);
            remove.append(createIcon('bi bi-x'));

            item.append(createIcon('bi bi-music-note'), name, remove);
            fragment.append(item);
        });

        container.replaceChildren(fragment);
    }

    function renderPodcasts(container, podcasts) {
        const fragment = document.createDocumentFragment();

        podcasts.forEach((podcast) => {
            const item = document.createElement('li');
            item.className = 'podcast-item';

            const title = document.createElement('span');
            title.textContent = podcast.title;
            title.title = podcast.title;

            const meta = document.createElement('span');
            meta.className = 'card-meta';
            meta.textContent = podcast.meta;

            item.append(createIcon('bi bi-soundwave'), title, meta);
            fragment.append(item);
        });

        container.replaceChildren(fragment);
    }

    SixMusic.ui = {
        renderCards,
        renderPlaylists,
        renderPodcasts
    };
})(window.SixMusic);
