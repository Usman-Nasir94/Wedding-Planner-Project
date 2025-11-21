// booking-form.js
import { createBooking } from "./bookings.js";
import { getCurrentUser } from "./users.js";

document.addEventListener("DOMContentLoaded", () => {

    const bookingForm = document.querySelector(".booking-form");
    const bookingSubmit = document.querySelector(".submit-btn");
console.log("hello1");
    if (!bookingForm) return;
console.log("hello2");

    bookingSubmit.addEventListener("click", (e) => {

        console.log("hello3");
        e.preventDefault();

        const user = getCurrentUser();
        if (!user) {
            alert("Please login before booking.");
            window.location.href = "login.html";
            return;
        }

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const eventType = document.getElementById("event-type").value;
        const date = document.getElementById("event-date").value;
        const time = document.getElementById("event-time").value;
        const venue = document.getElementById("venue").value.trim();
        const notes = document.getElementById("message").value.trim();

        // Services
        const services = Array.from(
            document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked')
        ).map(el => el.value);

        if (!name || !email || !phone || !eventType || !date || !time) {
            alert("Please fill all required fields.");
            return;
        }

        const result = createBooking({
            phone,
            eventType,
            date,
            time,
            services,
            venue,
            notes
        });

        if (result.success) {
            alert("Booking submitted successfully!");
            bookingForm.reset();
            window.location.href = "home.html";
        }
    });
});
