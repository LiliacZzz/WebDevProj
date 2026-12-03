(function () {
    "use strict";

    function createMovieCard(movie) {
        const article = document.createElement("article");
        article.className = "movie-card";

        const image = document.createElement("img");
        image.src = movie.image;
        image.alt = movie.title + " poster";
        image.loading = "lazy";
        image.width = 400;
        image.height = 600;

        const content = document.createElement("div");
        content.className = "movie-card-content";

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const meta = document.createElement("p");
        meta.className = "movie-meta";
        meta.textContent = movie.year + " · " + movie.genre;

        const button = document.createElement("button");
        button.className = "button button-secondary";
        button.type = "button";
        button.dataset.watchlistMovie = movie.id;
        updateWatchlistButton(button);

        content.append(title, meta, button);
        article.append(image, content);
        return article;
    }

    function updateWatchlistButton(button) {
        const saved = window.CineTrackAPI.isInWatchlist(button.dataset.watchlistMovie);
        button.textContent = saved ? "Remove from watchlist" : "Add to watchlist";
        button.setAttribute("aria-pressed", saved ? "true" : "false");
    }

    function renderMovieCards(movies, container) {
        container.replaceChildren();
        movies.forEach(function (movie) {
            container.append(createMovieCard(movie));
        });
    }

    document.addEventListener("click", function (event) {
        const button = event.target.closest("[data-watchlist-movie]");
        if (!button) return;

        window.CineTrackAPI.toggleWatchlist(button.dataset.watchlistMovie);
        updateWatchlistButton(button);
        document.dispatchEvent(new CustomEvent("cinetrack:watchlist-change"));
    });

    document.querySelectorAll("[data-genre]").forEach(function (section) {
        const genre = section.dataset.genre;
        const movies = window.CineTrackAPI.searchMovies("", genre);
        renderMovieCards(movies, section.querySelector("[data-movie-list]"));
    });

    window.CineTrackUI = {
        renderMovieCards: renderMovieCards
    };
}());
