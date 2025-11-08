// ===== Contact Form Handling =====
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.querySelector(".contact-form");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // stop reload

        // Collect form values
        const fullname = document.getElementById("fullname").value.trim();
        const contact = document.getElementById("contact").value.trim();
        const contact2 = document.getElementById("contact2").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (!fullname || !contact || !email || !message) {
            alert("Please fill in all required fields (Full name, Contact, Email, Message)");
            return;
        }

        // Save to localStorage
        const allMessages = JSON.parse(localStorage.getItem("messages") || "[]");

        const newMessage = {
            fullname,
            contact,
            contact2: contact2 || "N/A",
            email,
            message,
            date: new Date().toLocaleString()
        };

        allMessages.push(newMessage);
        localStorage.setItem("messages", JSON.stringify(allMessages));

        // Clear form + Success message
        contactForm.reset();
        alert("Your message has been sent successfully!");
    });
});
