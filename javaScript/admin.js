// admin.js
import { getAllBookings } from "./bookings.js";
import { getCurrentUser, removeCurrentUser } from "./users.js";

/* ------------------------------
   ADMIN PAGE INITIALIZATION
--------------------------------*/
document.addEventListener("DOMContentLoaded", () => {
    const user = getCurrentUser();

    // Only admins allowed
    if (!user || user.role !== "admin") {
        alert("Access denied! Admins only.");
        window.location.href = "login.html";
        return;
    }

    const bookingListEl = document.getElementById("booking-list");
    const filterBtns = document.querySelectorAll(".filter-btn");
    const logoutBtn = document.getElementById("logout-btn");

    /* ---- LOGOUT ---- */
    logoutBtn.addEventListener("click", () => {
        removeCurrentUser();
        window.location.href = "login.html";
    });

    /* ---- RENDER ALL BOOKINGS ---- */
    function renderBookings(filter = "all") {
        let bookings = getAllBookings();

        if (filter === "pending") {
            bookings = bookings.filter(b => b.status === "pending");
        }

        bookingListEl.innerHTML = "";

        if (bookings.length === 0) {
            bookingListEl.innerHTML = `<tr><td colspan="5" style="text-align:center;">No bookings found.</td></tr>`;
            return;
        }

        bookings.forEach(b => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${b.userName}</td>
                <td>${b.date}</td>
                <td>${b.eventType}</td>
                <td class="status ${b.status}">${capitalize(b.status)}</td>
                <td>
                    <button class="accept-btn" data-id="${b.id}" ${b.status === "accepted" ? "disabled" : ""}>Accept</button>
                    <button class="reject-btn" data-id="${b.id}" ${b.status === "rejected" ? "disabled" : ""}>Reject</button>
                </td>
            `;

            bookingListEl.appendChild(row);
        });

        attachActionEvents();
    }

    /* ---- HANDLE ACCEPT / REJECT ---- */
    function attachActionEvents() {
        const acceptButtons = document.querySelectorAll(".accept-btn");
        const rejectButtons = document.querySelectorAll(".reject-btn");

        acceptButtons.forEach(btn => {
            btn.addEventListener("click", () => updateStatus(btn.dataset.id, "accepted"));
        });

        rejectButtons.forEach(btn => {
            btn.addEventListener("click", () => updateStatus(btn.dataset.id, "rejected"));
        });
    }

    /* ---- UPDATE STATUS IN LOCAL STORAGE ---- */
    function updateStatus(id, newStatus) {
        let all = getAllBookings();

        const index = all.findIndex(b => b.id === id);
        if (index === -1) return;

        all[index].status = newStatus;

        localStorage.setItem("bookings", JSON.stringify(all));

        renderBookings(getActiveFilter());
    }

    /* ---- HELPER: ACTIVE FILTER ---- */
    function getActiveFilter() {
        const activeBtn = document.querySelector(".filter-btn.active");
        return activeBtn.textContent.trim().includes("Pending") ? "pending" : "all";
    }

    /* ---- FILTER CLICK EVENTS ---- */
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            renderBookings(getActiveFilter());
        });
    });

    /* ---- CAPITALIZE HELPER ---- */
    function capitalize(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    /* ---- INITIAL RENDER ---- */
    renderBookings("all");
});
