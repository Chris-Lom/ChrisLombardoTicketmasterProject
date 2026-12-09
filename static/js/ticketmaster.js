// Ticketmaster API key
const apiKey = "kSdGcUVDn2XLgcZvvR3CAobGBZOnZmnQ";

$(document).ready(function () {

    $("#search-button").click(results);
    function results() {

        // Get user input
        const genre = $("#genre").val();
        const city = $("#city").val();

        // Clear previous results
        $("#results-container").empty();

        // Check for empty inputs
        if (genre === "" && city === "") {
            $("#results-container").html(`
                <div class="alert alert-danger">
                    Fields cannot be empty. Please enter a genre and city.
                </div>
            `);
            return;
        }

        if (genre === "") {
            $("#results-container").html(`
                <div class="alert alert-danger">
                    Genre cannot be empty. Please enter a genre.
                </div>
            `);
            return;
        }

        if (city === "") {
            $("#results-container").html(`
                <div class="alert alert-danger">
                    City cannot be empty. Please enter a city.
                </div>
            `);
            return;
        }

        // Define search parameters
        let searchParameters = {
            classificationName: genre,
            city: city,
            sort: "date,asc",
            apikey: apiKey
        };

        // Handle different search categories
        if (genre.toLowerCase() === "concerts") {
            searchParameters.classificationName = "Music";
        }
        else if (genre.toLowerCase() === "theater") {
            searchParameters.classificationName = "Theatre";
        }
        else if (genre.toLowerCase() === "arts & theater") {
            searchParameters.classificationName = "Arts & Theatre";
        }

        // AJAX request
        $.ajax({
            url: "https://app.ticketmaster.com/discovery/v2/events.json",
            data: searchParameters,
            dataType: 'json',
            success: function(data) {
                console.log(data);
                // If entered events yielded no results, print 'no results found' message
                if (!data._embedded || !data._embedded.events || data._embedded.events.length === 0) {
                    $("#results-container").text(
                        "No results were found for the entered search term and city."
                    );
                    return;
                }

                const events = data._embedded.events;

                // Display number of events found
                $("#results-container").append(`
                    <h3 class="mb-3 text-secondary">
                        ${data.page.totalElements} events found
                    </h3>
                `);

                // Loop through the events
                for (let i = 0; i < events.length; i++) {
                    // Get event information
                    const eventID = events[i].id;
                    const eventName = events[i].name;
                    const eventURL = events[i].url;

                    // Get event image
                    let eventImage = "https://placehold.co/400x250?text=No+Image";
                    if (events[i].images && events[i].images.length > 0) {
                        eventImage = events[i].images[0].url;
                    }

                    // Get date and time
                    // Lots of built-in JavaScript methods used here to convert
                    let eventDate = "Date TBA"; //placeholder
                    let eventTime = "Time TBA";

                    if (events[i].dates && events[i].dates.start) {
                        if (events[i].dates.start.localDate) {
                            const date = new Date(
                                events[i].dates.start.localDate + "T00:00:00"
                            );
                            eventDate = date.toLocaleDateString("en-US", {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                                year: "numeric"
                            });
                        }
                        if (events[i].dates.start.localTime) {
                            const time = events[i].dates.start.localTime;
                            const formattedTime = new Date(
                                "2000-01-01T" + time
                            );
                            eventTime = formattedTime.toLocaleTimeString(
                                "en-US",
                                {
                                    hour: "numeric",
                                    minute: "2-digit"
                                }
                            );
                        }
                    }

                    // Get event information
                    let venue = "Venue information unavailable"; // Placeholder variables
                    let address = "Address unavailable";
                    let eventCity = city;
                    let state = "";

                    if (events[i]._embedded && events[i]._embedded.venues &&
                        events[i]._embedded.venues.length > 0) {

                        const venueData = events[i]._embedded.venues[0];
                        // 'If' statement for each piece of event information
                        if (venueData.name) {
                            venue = venueData.name;
                        }
                        if (venueData.address && venueData.address.line1) {
                            address = venueData.address.line1;
                        }
                        if (venueData.city && venueData.city.name) {
                            eventCity = venueData.city.name;
                        }
                        if (venueData.state && venueData.state.name) {
                            state = venueData.state.name;
                        }
                    }

                    // Used to generate city/state in event information
                    let eventLocation = eventCity;
                    if (state) {
                        eventLocation = eventCity + ", " + state;
                    }

                    // Add event card to results container
                    $("#results-container").append(`
                        <div class="card event-card shadow-sm">
                            <div class="row align-items-center">
                                <!-- Event image -->
                                <div class="col-md-4">
                                    <img src="${eventImage}" class="event-image rounded-start" alt="${eventName}">
                                </div>

                                <!-- Event information -->
                                <div class="col-md-5">
                                    <div class="card-body">
                                        <h4 class="event-title">${eventName}</h4>
                                        <p class="event-venue mb-1"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                                            <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/>
                                            </svg> ${venue}</p>
                                        <p class="mb-1">${address}</p>
                                        <p class="mb-0">${eventLocation}</p>
                                    </div>
                                </div>

                                <!-- Date, time, and tickets -->
                                <div class="col-md-3 text-center p-3">
                                    <h4 class="event-date text-primary-emphasis">${eventDate}</h4>
                                    <h5 class="text-primary-emphasis"> ${eventTime}</h5>
                                    <a href="${eventURL}" target="_blank" class="btn btn-outline-primary">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-ticket-detailed" viewBox="0 0 16 16">
                                          <path d="M4 5.5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m0 5a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M5 7a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2z"/>
                                          <path d="M0 4.5A1.5 1.5 0 0 1 1.5 3h13A1.5 1.5 0 0 1 16 4.5V6a.5.5 0 0 1-.5.5 1.5 1.5 0 0 0 0 3 .5.5 0 0 1 .5.5v1.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5V10a.5.5 0 0 1 .5-.5 1.5 1.5 0 1 0 0-3A.5.5 0 0 1 0 6zM1.5 4a.5.5 0 0 0-.5.5v1.05a2.5 2.5 0 0 1 0 4.9v1.05a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-1.05a2.5 2.5 0 0 1 0-4.9V4.5a.5.5 0 0 0-.5-.5z"/>
                                        </svg> Find tickets
                                    </a>
                                    <button type="button" class="btn btn-outline-success mt-2 save-event-button">Save for Later</button>
                                </div>
                            </div>
                        </div>
                    `);
                    // Save event button
                    $(".save-event-button").last().click(function () {
                        const savedEvent = {
                            event_id: eventID,
                            event_name: eventName,
                            event_url: eventURL,
                            event_image: eventImage,
                            event_date: eventDate,
                            event_time: eventTime,
                            venue: venue,
                            address: address,
                            event_location: eventLocation
                        };
                        saveEvent(savedEvent);
                    });
                }
            },
        });
    }
    // Save event to database
    function saveEvent(savedEvent) {
        const form = $("#save-event-form");
        for (let field in savedEvent) {
            const input = $("<input>");
            input.attr("type", "hidden");
            input.attr("name", field);
            input.val(savedEvent[field]);
            form.append(input);
        }
        form[0].submit();
    }
});