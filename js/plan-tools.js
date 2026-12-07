/* ===================================================================
   plan-tools.js: mock airfare + hotel lookup for plan.html
   =================================================================== */

(function () {
  // Mock airfare dataset (replace with API data later).
  var mockFlights = [
    { origin: "DTW", month: "Jan", airline: "Delta", stops: "1 stop", price: 422 },
    { origin: "DTW", month: "Mar", airline: "American", stops: "Nonstop", price: 498 },
    { origin: "ORD", month: "Feb", airline: "United", stops: "Nonstop", price: 367 },
    { origin: "ORD", month: "Apr", airline: "Volaris", stops: "1 stop", price: 325 },
    { origin: "JFK", month: "Nov", airline: "JetBlue", stops: "Nonstop", price: 415 },
    { origin: "JFK", month: "Dec", airline: "Delta", stops: "1 stop", price: 452 },
    { origin: "DFW", month: "Jan", airline: "American", stops: "Nonstop", price: 341 },
    { origin: "DFW", month: "Mar", airline: "Spirit", stops: "1 stop", price: 288 },
    { origin: "LAX", month: "Feb", airline: "Alaska", stops: "1 stop", price: 466 },
    { origin: "LAX", month: "Apr", airline: "Aeromexico", stops: "1 stop", price: 438 }
  ];

  // Mock hotel dataset (replace with API data later).
  var mockHotels = [
    { area: "Playa Norte", month: "Jan", name: "Casa del Sol", type: "Boutique hotel", nightly: 210 },
    { area: "Playa Norte", month: "Mar", name: "Mar Azul Suites", type: "Beachfront suites", nightly: 245 },
    { area: "Centro", month: "Feb", name: "Hotel Isla Centro", type: "Budget hotel", nightly: 118 },
    { area: "Centro", month: "Nov", name: "Casa Horizonte", type: "Guesthouse", nightly: 132 },
    { area: "Punta Sur", month: "Apr", name: "Cliffside Inn", type: "Quiet resort", nightly: 165 },
    { area: "Punta Sur", month: "Dec", name: "South Point Villas", type: "Villa stay", nightly: 198 },
    { area: "Sac Bajo", month: "Jan", name: "Laguna Garden", type: "Apartment hotel", nightly: 142 },
    { area: "Sac Bajo", month: "Mar", name: "Bay Breeze Stay", type: "Small hotel", nightly: 154 }
  ];

  var form = document.getElementById("airfare-form");
  var results = document.getElementById("airfare-results");
  var hotelForm = document.getElementById("hotel-form");
  var hotelResults = document.getElementById("hotel-results");

  // Guard so this file can be loaded safely only on pages with these forms.
  if (!form || !results || !hotelForm || !hotelResults) {
    return;
  }

  // Shared card renderer for airfare results.
  function renderFlights(items, budget) {
    if (!items.length) {
      results.innerHTML = '<p class="tip"><strong>No fares found.</strong> Try a different month or raise your budget above $' + budget + ".</p>";
      return;
    }

    var cards = items.map(function (flight) {
      return (
        '<article class="card">' +
          '<p class="card__category">' + flight.origin + " to CUN</p>" +
          '<h3 class="card__title">' + flight.airline + "</h3>" +
          '<p class="card__desc">Month: ' + flight.month + " • " + flight.stops + "</p>" +
          '<span class="card__cta">Est. $' + flight.price + " roundtrip</span>" +
        "</article>"
      );
    }).join("");

    results.innerHTML =
      '<p class="verified">Mock data only (not live pricing). Found ' + items.length + " option(s).</p>" +
      '<div class="cards">' + cards + "</div>";
  }

  // Shared card renderer for hotel results.
  function renderHotels(items, budget) {
    if (!items.length) {
      hotelResults.innerHTML = '<p class="tip"><strong>No hotels found.</strong> Try a different area/month or raise your nightly budget above $' + budget + ".</p>";
      return;
    }

    var cards = items.map(function (hotel) {
      return (
        '<article class="card">' +
          '<p class="card__category">' + hotel.area + " • " + hotel.month + "</p>" +
          '<h3 class="card__title">' + hotel.name + "</h3>" +
          '<p class="card__desc">' + hotel.type + "</p>" +
          '<span class="card__cta">Est. $' + hotel.nightly + " per night</span>" +
        "</article>"
      );
    }).join("");

    hotelResults.innerHTML =
      '<p class="verified">Mock data only (not live pricing). Found ' + items.length + " option(s).</p>" +
      '<div class="cards">' + cards + "</div>";
  }

  // Airfare form handler: filter by origin + month + budget.
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var origin = document.getElementById("origin").value;
    var month = document.getElementById("month").value;
    var budget = Number(document.getElementById("budget").value || 0);

    var filtered = mockFlights.filter(function (flight) {
      return flight.origin === origin && flight.month === month && flight.price <= budget;
    });

    filtered.sort(function (a, b) {
      return a.price - b.price;
    });

    renderFlights(filtered, budget);
  });

  // Hotel form handler: filter by area + month + nightly max.
  hotelForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var area = document.getElementById("hotel-area").value;
    var month = document.getElementById("hotel-month").value;
    var budget = Number(document.getElementById("hotel-budget").value || 0);

    var filtered = mockHotels.filter(function (hotel) {
      return hotel.area === area && hotel.month === month && hotel.nightly <= budget;
    });

    filtered.sort(function (a, b) {
      return a.nightly - b.nightly;
    });

    renderHotels(filtered, budget);
  });

  // Initial default cards so the tools are populated on load.
  renderFlights(
    mockFlights.filter(function (flight) {
      return flight.origin === "DTW" && flight.month === "Jan" && flight.price <= 500;
    }),
    500
  );

  renderHotels(
    mockHotels.filter(function (hotel) {
      return hotel.area === "Centro" && hotel.month === "Feb" && hotel.nightly <= 180;
    }),
    180
  );
})();
