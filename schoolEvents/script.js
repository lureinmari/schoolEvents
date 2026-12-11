
// Welcome message when the website loads
window.addEventListener("load", function() {
    console.log("Welcome to School Events Hub!");
});

// Click effect for event cards
const eventCards = document.querySelectorAll(".event-card");

eventCards.forEach(card => {
    card.addEventListener("click", function() {
        const eventName = card.querySelector("h3").textContent;
        alert("You selected: " + eventName);
    });
});
