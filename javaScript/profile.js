import { getCurrentUser } from "./users.js";
import { removeCurrentUser } from "./users.js";
import { getUserBookings } from "./bookings.js";
import { cancelBooking } from "./bookings.js";

document.addEventListener("DOMContentLoaded", () => {
    console.log("hello1");
    const user = getCurrentUser();
    if (!user) return;

    document.getElementById("userName").textContent = user.name;
    document.getElementById("userEmail").textContent = user.email;
    document.getElementById("userPh").textContent = "Add Phone no."


    const logOutBtn = document.getElementById("logoutBtn");

    logOutBtn.addEventListener("click", () => {
        removeCurrentUser();
        window.location.href = "home.html";
    });


    showBookings();


    function showBookings() {
        const tbody = document.getElementById("userBookings");
        tbody.innerHTML = "";

        const Bookings = getUserBookings();

        Bookings.forEach(booking => {
            const row = document.createElement("tr");

            row.innerHTML = `
            <td>${booking.id}</td>
            <td>${booking.date}</td>
            <td>${booking.time}</td>
            <td>${booking.services.join(", ")}</td>
            <td>
                <span class="status ${booking.status}">
                    ${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                </span>
            </td>
            <td>
                <button class="cancel-btn" ${booking.status !== "pending" ? "disabled" : ""}>
                    Cancel
                </button>
            </td>
        `;

            const cancelBtn = row.querySelector(".cancel-btn");
            if (booking.status === "pending") {
                cancelBtn.addEventListener("click", () => {
                    cancelBooking(booking.id);
                    showBookings();
                });
            }

            tbody.appendChild(row); 
        });
    }


});