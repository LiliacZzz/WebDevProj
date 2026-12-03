$(document).ready(function () {

    // must match what is shown on movie.html
    let selectedMovie = {
        id: "1",
        title: "Fall Guy",
        year: 2024,
        genre: "Action, Comedy",
        poster: "images/FallGuy.jpg",
        watched: false,
        personalRating: 0
    };
    
    $("#add-watchlist").on("click", function () {
        let watchlist = getWatchlist();
        
        let alreadyAdded = watchlist.some(m => m.id === selectedMovie.id);
        
        if (alreadyAdded) {
            alert("This movie is already in your watchlist!");
            return;
        }
        
        watchlist.push(selectedMovie);
        saveWatchlist(watchlist);
        alert("Movie added to your watchlist!");
    });
    
    $("#rating-form").on("submit", function (event) {
        event.preventDefault();
        
        let rating = $('input[name="rating"]:checked').val();
        
        // save the rating if the movie is already in the watchlist
        let watchlist = getWatchlist();
        let movie = watchlist.find(m => m.id === selectedMovie.id);
        
        if (movie) {
            movie.personalRating = Number(rating);
            saveWatchlist(watchlist);
        }
        
        $("#rating-message").text(
            "You rated " + selectedMovie.title + " " + rating + " out of 5!"
        );
    });

});