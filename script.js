const bookingForm = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");

const prices = {
    Goa: 5999,
    Venice: 45999,
    Thailand: 19999,
    Agra: 3999
};

// Set minimum travel date to today
const today = new Date().toISOString().split("T")[0];
document.getElementById("travelDate").min = today;

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("travelDate").value;
    const travellers = Number(document.getElementById("travellers").value);

    if (!prices[destination] || travellers < 1 || travellers > 20) {
        confirmation.textContent = "Please enter valid booking details.";
        return;
    }

    const totalPrice = prices[destination] * travellers;

    confirmation.innerHTML = `
        <h3>🎉 Booking Request Successful!</h3>
        <p>Thank you, ${name}!</p>
        <p>Destination: ${destination}</p>
        <p>Travel Date: ${date}</p>
        <p>Travellers: ${travellers}</p>
        <p>Total Estimated Price: ₹${totalPrice.toLocaleString("en-IN")}</p>
        <p>Confirmation request received for ${email}.</p>
    `;

    bookingForm.reset();
    document.getElementById("travelDate").min = today;
});
