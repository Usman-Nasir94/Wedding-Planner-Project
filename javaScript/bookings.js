// bookings.js
import { getCurrentUser } from "./users.js";

/* ---- GET ALL BOOKINGS ---- */
export function getAllBookings() {
    return JSON.parse(localStorage.getItem("bookings") || "[]");
}

/* ---- SAVE ALL BOOKINGS ---- */
function saveAllBookings(bookings) {
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

/* ---- GET BOOKINGS ONLY FOR LOGGED-IN USER ---- */
export function getUserBookings() {
    const user = getCurrentUser();
    if (!user) return [];
    
    const bookings = getAllBookings();
    return bookings.filter(b => b.userEmail === user.email);
}

/* ---- CREATE BOOKING ---- */
export function createBooking(data) {
    const user = getCurrentUser();
    if (!user) return { success: false, message: "You must be logged in." };

    const bookings = getAllBookings();

    const newBooking = {
        id: "BB-" + Math.floor(Math.random() * 10000),
        userName: user.name,
        userEmail: user.email,

        phone: data.phone,
        eventType: data.eventType,
        date: data.date,
        time: data.time,
        services: data.services,
        venue: data.venue,
        notes: data.notes,

        status: "pending",
        createdAt: new Date().toLocaleString()
    };

    bookings.push(newBooking);
    saveAllBookings(bookings);

    return { success: true, booking: newBooking };
}

/* ---- CANCEL BOOKING ---- */
export function cancelBooking(bookingId) {
    let bookings = getAllBookings();

    bookings = bookings.filter(b => b.id !== bookingId); 
    // delete booking

    saveAllBookings(bookings);

    return true;
}
