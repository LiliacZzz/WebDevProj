(function () {
    "use strict";

    const movies = [
        { id: "focker-in-law", title: "Focker in Law", year: 2026, genre: "Comedy", image: "images/law.jpg" },
        { id: "the-naked-gun", title: "The Naked Gun", year: 2025, genre: "Comedy", image: "images/TheNakedGun.jpg" },
        { id: "the-fall-guy", title: "The Fall Guy", year: 2024, genre: "Comedy", image: "images/FallGuy.jpg" },
        { id: "a-quiet-place-day-one", title: "A Quiet Place: Day One", year: 2024, genre: "Horror", image: "images/Quiet.jpg" },
        { id: "sinners", title: "Sinners", year: 2025, genre: "Horror", image: "images/Sinners.jpg" },
        { id: "obsession", title: "Obsession", year: 2026, genre: "Horror", image: "images/Obbsession.jpg" }
    ];

    const watchlistKey = "cinetrack.watchlist";
    const reviewsKey = "cinetrack.reviews";
    const starterReviews = [
        { id: "starter-abby", name: "Abby", text: "I love this site." },
        { id: "starter-jason", name: "Jason", text: "Obsession was creepy!" },
        { id: "starter-jackie", name: "Jackie", text: "Favourite movie manager." },
        { id: "starter-shauna", name: "Shauna", text: "Love the watchlist feature." }
    ];

    function readStoredList(key) {
        const value = window.localStorage.getItem(key);
        if (value === null) return [];

        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed)) {
            throw new Error("Saved CineTrack data is invalid. Clear this site's local storage and try again.");
        }
        return parsed;
    }

    function writeStoredList(key, list) {
        window.localStorage.setItem(key, JSON.stringify(list));
    }

    function getMovies() {
        return movies.map(function (movie) {
            return { ...movie };
        });
    }

    function searchMovies(query, genre) {
        const normalizedQuery = (query || "").trim().toLocaleLowerCase();
        const normalizedGenre = (genre || "").trim().toLocaleLowerCase();

        return movies.filter(function (movie) {
            const matchesTitle = !normalizedQuery || movie.title.toLocaleLowerCase().includes(normalizedQuery);
            const matchesGenre = !normalizedGenre || movie.genre.toLocaleLowerCase() === normalizedGenre;
            return matchesTitle && matchesGenre;
        }).map(function (movie) {
            return { ...movie };
        });
    }

    function getWatchlist() {
        const savedIds = new Set(readStoredList(watchlistKey));
        return movies.filter(function (movie) {
            return savedIds.has(movie.id);
        }).map(function (movie) {
            return { ...movie };
        });
    }

    function isInWatchlist(movieId) {
        return readStoredList(watchlistKey).includes(movieId);
    }

    function toggleWatchlist(movieId) {
        if (!movies.some(function (movie) { return movie.id === movieId; })) {
            throw new Error("Cannot update the watchlist: movie not found.");
        }
        const savedIds = readStoredList(watchlistKey);
        const existingIndex = savedIds.indexOf(movieId);
        if (existingIndex === -1) {
            savedIds.push(movieId);
        } else {
            savedIds.splice(existingIndex, 1);
        }
        writeStoredList(watchlistKey, savedIds);
        return existingIndex === -1;
    }

    function getReviews() {
        const reviews = readStoredList(reviewsKey);
        return (reviews.length ? reviews : starterReviews).slice().reverse();
    }

    function addReview(name, text) {
        const normalizedName = (name || "").trim();
        const normalizedText = (text || "").trim();
        if (!normalizedName || !normalizedText) {
            throw new Error("Please enter your name and a review.");
        }

        const storedReviews = readStoredList(reviewsKey);
        const reviews = storedReviews.length ? storedReviews : starterReviews.slice();
        reviews.push({
            id: Date.now().toString(36) + Math.random().toString(36).slice(2),
            name: normalizedName,
            text: normalizedText,
            date: new Date().toISOString()
        });
        writeStoredList(reviewsKey, reviews);
    }

    window.CineTrackAPI = {
        getMovies: getMovies,
        searchMovies: searchMovies,
        getWatchlist: getWatchlist,
        isInWatchlist: isInWatchlist,
        toggleWatchlist: toggleWatchlist,
        getReviews: getReviews,
        addReview: addReview
    };
}());
