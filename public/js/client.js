// Page load event listener when all html file run and DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  // AJAX 1:get HTML data
  fetch("../api/data-html")
    .then(function (response) {
      return response.text();
    })
    //process the text stream and insert it into the page
    .then(function (data) {
      document.getElementById("html-content").innerHTML = data;
    })
    .catch(function (error) {
      console.error("Error loading HTML data:", error);
      document.getElementById("html-content").innerHTML =
        "<p>Error loading data</p>";
    });

  // AJAX 2: get JSON data
  fetch("/api/data-json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      var jsonContainer = document.getElementById("json-content");

      // Create a container div
      var cardsDiv = document.createElement("div");
      cardsDiv.className = "travel-cards";

      for (var i = 0; i < data.length; i++) {
        var item = data[i];

        // create a card for each item
        var card = document.createElement("div");
        card.className = "travel-card";

        // create city tile
        var city = document.createElement("h3");
        city.textContent = item.city;

        // country information
        var country = document.createElement("p");
        country.innerHTML = "<strong>Country:</strong> " + item.country;

        // season information
        var season = document.createElement("p");
        season.innerHTML = "<strong>Best Season:</strong> " + item.bestSeason;

        // must visit places
        var mustVisit = document.createElement("p");
        mustVisit.innerHTML = "<strong>Must Visit:</strong> " + item.mustVisit;

        // create stay days information
        var stayDays = document.createElement("p");
        stayDays.innerHTML = "<strong>Stay Days:</strong> " + item.stayDays;

        // add all elements to the card
        card.appendChild(city);
        card.appendChild(country);
        card.appendChild(season);
        card.appendChild(mustVisit);
        card.appendChild(stayDays);

        // push the card to the container
        cardsDiv.appendChild(card);
      }

      // clear the container and add the cards
      jsonContainer.innerHTML = "";
      jsonContainer.appendChild(cardsDiv);
    })
    .catch(function (error) {
      console.error("Error loading JSON data:", error);
      document.getElementById("json-content").innerHTML =
        "<p>Error loading data</p>";
    });
});
