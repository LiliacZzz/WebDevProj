(function () {
    "use strict";

    const form = document.getElementById("reviewForm");
    const nameInput = document.getElementById("name");
    const reviewInput = document.getElementById("review");
    const message = document.getElementById("reviewMessage");
    const list = document.getElementById("reviewList");
    const emptyState = document.getElementById("noReviews");

    function renderReviews() {
        const reviews = window.CineTrackAPI.getReviews();
        list.replaceChildren();

        reviews.forEach(function (review) {
            const card = document.createElement("article");
            card.className = "review-card";

            const header = document.createElement("header");
            const author = document.createElement("h3");
            author.textContent = review.name;
            header.append(author);

            if (review.date) {
                const date = document.createElement("time");
                const parsedDate = new Date(review.date);
                if (!Number.isNaN(parsedDate.getTime())) {
                    date.dateTime = parsedDate.toISOString();
                    date.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(parsedDate);
                    header.append(date);
                }
            }

            const text = document.createElement("p");
            text.textContent = review.text;
            card.append(header, text);
            list.append(card);
        });

        emptyState.hidden = reviews.length > 0;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        message.textContent = "";
        try {
            window.CineTrackAPI.addReview(nameInput.value, reviewInput.value);
            form.reset();
            message.textContent = "Thanks — your review has been added on this device.";
            renderReviews();
        } catch (error) {
            message.textContent = error.message;
        }
    });

    renderReviews();
}());
