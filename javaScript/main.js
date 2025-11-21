import { getCurrentUser, removeCurrentUser } from "./users.js"



document.addEventListener('DOMContentLoaded', () => {


    const loginBtns = document.querySelectorAll('.home-login, .login-btn');
    const signupBtns = document.querySelectorAll('.home-signup, .signup-btn');
    const navbarAuthArea = document.querySelector('.navbar .login-signup');
    const requiresLoginLinks = document.querySelectorAll('.requires-login');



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
            logoutBtn.addEventListener('click', removeCurrentUser);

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


    requiresLoginLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const user = getCurrentUser();
            e.preventDefault();

            // check which button was clicked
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


//    pointing to work button

const pointingWorkBtn = document.querySelector(".pointing-work-btn");
pointingWorkBtn.addEventListener('click', () => {

    window.location.href = 'our-work.html';
});


// contact us button footer

const contactBtn = document.querySelector(".requires-login");


contactBtn.addEventListener('click', () => {
    const user = getCurrentUser();
    if(user){
window.location.href = 'contact-us.html';
    }
    else {
        alert("login first");
    }
    
});