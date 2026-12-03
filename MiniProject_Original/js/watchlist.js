let currentStatus = "all";

function displayMovies() {
    let watchlist = getWatchlist();
    let genre = $("#genre-filter").val();
    
    let filtered = watchlist.filter(function (movie) {
        let matchesGenre = genre === "all" || movie.genre.includes(genre);
        let matchesStatus = currentStatus === "all" ||
            (currentStatus === "watched" && movie.watched) ||
            (currentStatus === "unwatched" && !movie.watched);
        return matchesGenre && matchesStatus;
    });
    
    $("#movie-count").text("My Movies (" + watchlist.length + ")");
    $("#watchlist-movies").empty();
    
    if (filtered.length === 0) {
        $("#watchlist-movies").html("<p>No movies found.</p>");
        return;
    }
    
    filtered.forEach(function (movie) {
        let poster = movie.poster || "https://placehold.co/300x400/151f30/22c55e?text=Movie";
        let watchedText = movie.watched ? "Watched" : "Not Watched";
        
        $("#watchlist-movies").append(`
            <div class="movie-card">
                <img src="${poster}" alt="${movie.title} poster">
                <h3>${movie.title}</h3>
                <p>${movie.year} | ${movie.genre}</p>
                <p class="watched-label">${watchedText}</p>
                <button onclick="toggleWatched('${movie.id}')">Change Status</button>
                <button onclick="removeMovie('${movie.id}')">Remove</button>
            </div>
        `);
    });
}

function toggleWatched(id) {
    let watchlist = getWatchlist();
    let movie = watchlist.find(m => m.id === id);
    movie.watched = !movie.watched;
    saveWatchlist(watchlist);
    displayMovies();
}

function removeMovie(id) {
    let watchlist = getWatchlist().filter(m => m.id !== id);
    saveWatchlist(watchlist);
    displayMovies();
}

$(document).ready(function () {
    displayMovies();
    
    $("#genre-filter").on("change", displayMovies);
    
    $(".status-btn").on("click", function () {
        currentStatus = $(this).data("status");
        $(".status-btn").removeClass("active");
        $(this).addClass("active");
        displayMovies();
    });
});