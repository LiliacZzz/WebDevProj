function updateStatistics() {
    let watchlist = getWatchlist();
    
    let total = watchlist.length;
    let watched = watchlist.filter(movie => movie.watched).length;
    let unwatched = total - watched;
    let percentage = total > 0 ? Math.round((watched / total) * 100) : 0;
    
    $("#total-movies").text(total);
    $("#watched-movies").text(watched);
    $("#unwatched-movies").text(unwatched);
    $("#completion-rate").text(percentage + "%");
    
    $("#progress-bar").css("width", percentage + "%");
    $("#progress-text").text(percentage + "% of your watchlist completed");
    
    // count movies in each genre (a movie can have more than one)
    let genres = {};
    watchlist.forEach(function (movie) {
        movie.genre.split(", ").forEach(function (genre) {
            genres[genre] = (genres[genre] || 0) + 1;
        });
    });
    
    let genreHTML = "";
    for (let genre in genres) {
        let genrePercentage = (genres[genre] / total) * 100;
        
        genreHTML += `
            <div class="genre-row">
                <p>${genre} (${genres[genre]})</p>
                <div class="genre-bar">
                    <div class="genre-bar-fill" style="width: ${genrePercentage}%"></div>
                </div>
            </div>
        `;
    }
    
    $("#genre-statistics").html(genreHTML || "<p>No movie data available.</p>");
}

$(document).ready(updateStatistics);