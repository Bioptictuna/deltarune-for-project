// JavaScript Document

document.addEventListener("DOMContentLoaded", function() {

    const feedbackForm = document.getElementById("feedbackForm");
    const formMessage = document.getElementById("formMessage");

    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const visitorName = document.getElementById("visitorName").value;

            formMessage.textContent = "Thank you, " + visitorName + "! Your feedback has been received.";

            feedbackForm.reset();

        });
    }

});
