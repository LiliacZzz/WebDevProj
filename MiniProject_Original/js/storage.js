localStorage.removeItem("watchlist");
const defaultWatchlist = [
    { id: "1", title: "Fall Guy", year: 2024, genre: "Action, Comedy", poster: "images/FallGuy.jpg", watched: false },
    { id: "2", title: "Sinners", year: 2025, genre: "Horror", poster: "images/Sinners.jpg", watched: true },
    { id: "3", title: "Obsession", year: 2026, genre: "Horror", poster: "images/Obbsession.jpg", watched: false }
];

function saveWatchlist(watchlist) {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

function getWatchlist() {
    let saved = localStorage.getItem("watchlist");
    
    if (saved === null) {
        saveWatchlist(defaultWatchlist);
        return defaultWatchlist;
    }
    
    return JSON.parse(saved);
}