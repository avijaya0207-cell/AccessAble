// ACCESSABLE - MAIN JAVASCRIPT

// 1. PLACE SEARCH FUNCTION

function searchPlaces() {
const input = document.getElementById("placeSearch");
const searchValue = input.value.toLowerCase().trim();
const cards = document.querySelectorAll(".place-card");

let found = 0;

cards.forEach(card => {
    const content = card.innerText.toLowerCase();

    if (content.includes(searchValue)) {
        card.style.display = "block";
        found++;
    } else {
        card.style.display = "none";
    }
});

let message = document.getElementById("searchMessage");

if (!message) {
    message = document.createElement("p");
    message.id = "searchMessage";
    message.style.textAlign = "center";
    message.style.marginTop = "20px";

    document.getElementById("placeResults")
        .after(message);
}

if (searchValue === "") {
    cards.forEach(card => card.style.display = "block");
    message.textContent = "Showing all available categories.";
} else if (found > 0) {
    message.textContent = found + " matching categories found.";
} else {
    message.textContent = "No matching categories found. Try another search.";
}

}

// Search while typing

document.getElementById("placeSearch")
.addEventListener("input", searchPlaces);

// 2. ACCESSIBILITY REPORT FORM

document.getElementById("reportForm")
.addEventListener("submit", function(event) {

event.preventDefault();

const name = document.getElementById("reportName").value.trim();
const location = document.getElementById("reportLocation").value.trim();
const message = document.getElementById("reportMessage").value.trim();

const status = document.getElementById("reportStatus");

if (!name || !location || !message) {
    status.textContent = "Please complete all fields.";
    status.style.color = "red";
    return;
}

// Demo only: report is not saved to a database yet.

status.textContent =
    "Thank you, " + name +
    "! Your report has been received in this demo.";

status.style.color = "#16A085";

this.reset();

});

// 3. SMOOTH NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(link => {

link.addEventListener("click", function(event) {

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth"
        });
    }
});

});

// 4. WELCOME MESSAGE

console.log("AccessAble website loaded successfully!");
console.log("Accessibility for Everyone. Independence for All.");
