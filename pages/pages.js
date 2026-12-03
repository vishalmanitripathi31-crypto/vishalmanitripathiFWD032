
// =================================
// PG BUDGET FILTER
// =================================

function filterPG() {

    let budget = document.getElementById("pgBudget").value;

    let cards = document.querySelectorAll(".listings .card");
    let count = 0;

    cards.forEach(function(card) {

        let rent = Number(card.getAttribute("data-rent"));

        if (budget === "all" || rent < Number(budget)) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }

    });

    let result = document.getElementById("pgResult");

    if (result) {
        result.innerText = count + " PG options found.";
    }
}


// =================================
// FLAT BUDGET AND BHK FILTER
// =================================

function filterFlats() {

    let budget = document.getElementById("flatBudget").value;
    let type = document.getElementById("flatType").value;

    let cards = document.querySelectorAll(".flat-card");
    let count = 0;

    cards.forEach(function(card) {

        let rent = Number(card.getAttribute("data-rent"));
        let bhk = card.getAttribute("data-type");

        let budgetMatch =
            budget === "all" || rent < Number(budget);

        let typeMatch =
            type === "all" || bhk === type;

        if (budgetMatch && typeMatch) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }

    });

    let result = document.getElementById("flatResult");

    if (result) {
        result.innerText = count + " flat options found.";
    }
}


// =================================
// ENQUIRY BUTTON
// =================================

function enquire(name) {

    alert(
        "Thank you for your interest in " + name +
        "!\nPlease contact the accommodation provider " +
        "to confirm availability."
    );

}


// =================================
// CONTACT FORM
// =================================

function submitContact(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value;

    let result = document.getElementById("contactResult");

    result.innerText =
        "Thank you, " + name +
        "! Your enquiry has been recorded in this demo.";

    document.getElementById("contactForm").reset();

}
s