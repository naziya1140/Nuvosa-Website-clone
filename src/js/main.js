// Import our custom CSS
import { bottom } from '@popperjs/core';
import '../scss/styles.scss'

// Import all of Bootstrap’s JS
import * as bootstrap from 'bootstrap'

//popup box
const popup = document.querySelector('.popup');
const popupText = document.querySelector('.popup .message');
const namebox = document.querySelector('.subscribe-name');
const emailbox = document.querySelector('.subscribe-email');

function showPopup(message) {
    popupText.textContent = message;
    popup.classList.add('show');  
    
    setTimeout(() => {
        popup.classList.remove('show');
    }, 3000); 
}

function markBox(inputBox){
    const prevBorderBottom = inputBox.style.borderBottom;
    inputBox.style.borderBottom = '3px solid red';
    setTimeout(()=>{
        inputBox.style.borderBottom = prevBorderBottom;
    }, 1500)
}

//subscribe box validation.
const subscribeForm = document.querySelector('#subscribe-form');

subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let subscribeName = document.querySelector(".subscribe-name").value.trim();
    let subscribeEmail = document.querySelector(".subscribe-email").value.trim();

    console.log(subscribeName)
    console.log(subscribeEmail)

    if (subscribeName === "" || subscribeEmail === "") {
        alert("Please fill all the fields!");
    }

    const nameRegex = /^[a-zA-Z\s-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!nameRegex.test(subscribeName)) {
        showPopup("please enter a valid name");
        markBox(namebox);
        return;
    }

    if (!emailRegex.test(subscribeEmail)) {
        showPopup("please enter a valid Email");
        markBox(emailbox);
        return;
    }

    showPopup('Successfully Subscribed!')
    return;
});

