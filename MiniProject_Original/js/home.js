// List of movies
const movies = [
    "Focker In-Law",
    "The Naked Gun",
    "Fall Guy",
    "A Quiet Place DAY ONE",
    "Sinners",
    "Obsession"
];

// Get the button and result paragraph
const surpriseButton = document.getElementById("surpriseButton");
const recommendationResult = document.getElementById("recommendationResult");

// Function to choose a random movie
function recommendMovie() {

    const randomNumber = Math.floor(Math.random() * movies.length);

    const selectedMovie = movies[randomNumber];

    recommendationResult.textContent = "We recommend: " + selectedMovie;
}

// Listen for button click
surpriseButton.addEventListener("click", recommendMovie);