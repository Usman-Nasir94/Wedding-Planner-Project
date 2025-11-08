document.addEventListener('DOMContentLoaded', () => {

    // ======= ELEMENTS =======
    const loginBtns = document.querySelectorAll('.home-login, .login-btn');
    const signupBtns = document.querySelectorAll('.home-signup, .signup-btn');
    const navbarAuthArea = document.querySelector('.navbar .login-signup');
    const requiresLoginLinks = document.querySelectorAll('.requires-login');

    // ======= USER MANAGEMENT =======
    function getUsers() {
        try { return JSON.parse(localStorage.getItem('users') || '[]'); }
        catch (e) { return []; }
    }

    function saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    }

    function getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem('currentUser'));
        } catch {
            return null;
        }
    }

    function setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    function logoutUser() {
        localStorage.removeItem('currentUser');
        location.reload();
    }

    // ======= NAVBAR UPDATE =======
    function updateNavbar() {
        const user = getCurrentUser();

        // Clear old content
        if (!navbarAuthArea) return;
        navbarAuthArea.innerHTML = '';

        if (user) {
            // Create My Account & Logout Buttons
            const container = document.createElement('div');
            container.classList.add('logout-container');

            const myAccountBtn = document.createElement('button');
            myAccountBtn.textContent = 'My Account';
            Object.assign(myAccountBtn.style, {
                padding: '6px 12px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                background: '#ff6f3c',
                color: '#fff',
                marginRight: '8px'
            });
            myAccountBtn.addEventListener('click', () => {
                window.location.href = 'my-account.html';
            });

            const logoutBtn = document.createElement('button');
            logoutBtn.textContent = 'Logout';
            Object.assign(logoutBtn.style, {
                padding: '6px 12px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                background: '#ff6f3c',
                color: '#fff'
            });
            logoutBtn.addEventListener('click', logoutUser);

            container.appendChild(myAccountBtn);
            container.appendChild(logoutBtn);
            navbarAuthArea.appendChild(container);
        } else {
            // Show login/signup buttons
            const loginBtn = document.createElement('button');
            loginBtn.textContent = 'Login';
            loginBtn.classList.add('login-btn');
            loginBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });

            const signupBtn = document.createElement('button');
            signupBtn.textContent = 'Signup';
            signupBtn.classList.add('signup-btn');
            signupBtn.addEventListener('click', () => {
                sessionStorage.setItem('openSignup', true);
                window.location.href = 'index.html';
            });

            navbarAuthArea.appendChild(loginBtn);
            navbarAuthArea.appendChild(signupBtn);
        }
    }

    updateNavbar();

    // ======= RESTRICTED LINKS =======
    requiresLoginLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const user = getCurrentUser();
            e.preventDefault();

            // Check which button was clicked
            const isContact = link.classList.contains('contact');
            const isStartPlanning = link.classList.contains('start-planning');

            const redirectPage = isContact ? 'contact-us.html' :
                isStartPlanning ? 'booking.html' : 'index.html';

            if (!user) {
                sessionStorage.setItem('postLoginRedirect', redirectPage);
                sessionStorage.setItem('openSignup', true);
                window.location.href = 'index.html';
            } else {
                window.location.href = redirectPage;
            }
        });
    });
    


});



//    Services cards


// const eventCard = document.querySelector('.card1');
// const otdoorCateringCard = document.querySelector('.card2');
// const videographyPhotographyCard = document.querySelector('.card3');
// const foodBeveragesCard = document.querySelector('.card4');
// const indoorCateringCard = document.querySelector('.card5');
// const securityServicesCard = document.querySelector('.card6');

// if (eventCard) {
//     eventCard.addEventListener('click', () => {
//         sessionStorage.setItem('scrollToService', '.Event-Planning-service');
//         window.location.href = 'our-services.html';
//     });
// }
// if (otdoorCateringCard) {
//     otdoorCateringCard.addEventListener('click', () => {
//         sessionStorage.setItem('scrollToService', '.Outdoor-Catering-service');
//         window.location.href = 'our-services.html';
//     });
// }
// if (videographyPhotographyCard) {
//     videographyPhotographyCard.addEventListener('click', () => {
//         sessionStorage.setItem('scrollToService', '.Videography-service');
//         window.location.href = 'our-services.html';
//     });
// }
// if (foodBeveragesCard) {
//     foodBeveragesCard.addEventListener('click', () => {
//         sessionStorage.setItem('scrollToService', '.Food-Beverages-service');
//         window.location.href = 'our-services.html';
//     });
// }
// if (indoorCateringCard) {
//     indoorCateringCard.addEventListener('click', () => {
//         sessionStorage.setItem('scrollToService', '.Indoor-Catering-service');
//         window.location.href = 'our-services.html';
//     });
// }
// if (securityServicesCard) {
//     securityServicesCard.addEventListener('click', () => {
//         sessionStorage.setItem('scrollToService', '.Security-Services-service');
//         window.location.href = 'our-services.html';
//     });
// }

//  For Our Services Page 
// document.addEventListener('DOMContentLoaded', () => {
//     // Get the stored section name (if any)
//     const targetClass = sessionStorage.getItem('scrollToService');

//     if (targetClass) {
//         const section = document.querySelector(targetClass);
//         if (section) {
//             // Smoothly scroll to that section
//             section.scrollIntoView({ behavior: 'smooth' });
//         }
//         // Remove after scrolling so it doesn’t repeat next time
//         sessionStorage.removeItem('scrollToService');
//     }
// });



//     service cards
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        let targetClass = '';

        switch (card.classList[0]) { // for 'card1', 'card2' ....
            case 'card1':
                targetClass = '.Event-Planning-service';
                break;
            case 'card2':
                targetClass = '.Outdoor-Catering-service';
                break;
            case 'card3':
                targetClass = '.Videography-service';
                break;
            case 'card4':
                targetClass = '.Food-Beverages-service';
                break;
            case 'card5':
                targetClass = '.Indoor-Catering-service';
                break;
            case 'card6':
                targetClass = '.Security-Services-service';
                break;
        }

        if (targetClass) {
            sessionStorage.setItem('scrollToService', targetClass);
            window.location.href = 'our-services.html';
        }
    });
});

//  Our Services Page 
document.addEventListener('DOMContentLoaded', () => {
    const targetClass = sessionStorage.getItem('scrollToService');
    if (targetClass) {
        const section = document.querySelector(targetClass);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
        sessionStorage.removeItem('scrollToService');
    }
});


// reviews slider

// const leftSlider = document.querySelectorAll('.slide-left');
// const rightSlider = document.querySelectorAll('.slide-right');

// if(leftSlider){
//     leftSlider.addEventListener('click', () => {

//     })
// }



// === Customer Reviews Slider ===
document.addEventListener("DOMContentLoaded", () => {
    const prevBtn = document.querySelector(".reviews-header button:first-child");
    const nextBtn = document.querySelector(".reviews-header button:last-child");
    const cardContainer = document.querySelector(".card-container");

    let scrollAmount = 0; // current scroll position
    const scrollStep = 300; // how many pixels to slide each time (adjust as needed)

    if (prevBtn && nextBtn && cardContainer) {
        prevBtn.addEventListener("click", () => {
            cardContainer.scrollBy({
                left: -scrollStep,
                behavior: "smooth"
            });
        });

        nextBtn.addEventListener("click", () => {
            cardContainer.scrollBy({
                left: scrollStep,
                behavior: "smooth"
            });
        });
    }
});

//    pointing to work button

const pointingWorkBtn = document.querySelector(".pointing-work-btn");


pointingWorkBtn.addEventListener('click', () =>{

    window.location.href = 'our-work.html';
});
