(function () {
    "use strict";

    const form = document.getElementById("searchForm");
    const queryInput = document.getElementById("movieQuery");
    const genreFilter = document.getElementById("genreFilter");
    const results = document.getElementById("searchResults");
    const heading = document.getElementById("resultsHeading");
    const count = document.getElementById("resultCount");
    const noResults = document.getElementById("noResults");

    function renderResults() {
        const movies = window.CineTrackAPI.searchMovies(queryInput.value, genreFilter.value);
        window.CineTrackUI.renderMovieCards(movies, results);
        heading.textContent = queryInput.value.trim() ? "Search results" : "All movies";
        count.textContent = movies.length + (movies.length === 1 ? " movie" : " movies");
        noResults.hidden = movies.length > 0;
    }

    const params = new URLSearchParams(window.location.search);
    queryInput.value = params.get("q") || "";
    genreFilter.value = params.get("genre") || "";
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        renderResults();
    });
    queryInput.addEventListener("input", renderResults);
    genreFilter.addEventListener("change", renderResults);

    renderResults();
}());
