
// SEARCH ACCOMMODATION

function searchAccommodation() {

    let search = document.getElementById("searchBox").value.trim().toLowerCase();

    if (search === "pg" || search === "pgs") {

        window.location.href = "pages/pgs.html";

    }

    else if (search === "flat" || search === "flats") {

        window.location.href = "pages/flats.html";

    }

    else {

        document.getElementById("result").innerHTML =
        "Please enter PG or Flat.";

    }

}


// PG BUTTON

function showPG() {

    window.location.href = "pages/pgs.html";

}


// FLATS BUTTON

function showFlats() {

    window.location.href = "pages/flats.html";

}
