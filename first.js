/* =========================
   Dark Mode Toggle
========================= */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }
});


/* =========================
   Show Message Button
========================= */

const messageButton =
    document.getElementById("messageButton");

const welcomeText =
    document.getElementById("welcomeText");

messageButton.addEventListener("click", function () {

    welcomeText.textContent =
        "🎉 Great! You successfully interacted with the webpage.";

    messageButton.textContent =
        "Message Shown";

});


/* =========================
   Greeting User
========================= */

const nameInput =
    document.getElementById("nameInput");

const greetButton =
    document.getElementById("greetButton");

const greeting =
    document.getElementById("greeting");

greetButton.addEventListener("click", function () {

    const name = nameInput.value.trim();

    if (name === "") {

        greeting.textContent =
            "Please enter your name.";

        return;
    }

    greeting.textContent =
        `Hello, ${name}! 👋 Welcome to the website.`;

});


/* =========================
   Counter
========================= */

const counterElement =
    document.getElementById("counter");

const increaseButton =
    document.getElementById("increaseButton");

const decreaseButton =
    document.getElementById("decreaseButton");

let count = 0;


/* Increase Counter */

increaseButton.addEventListener("click", function () {

    count++;

    counterElement.textContent = count;

});


/* Decrease Counter */

decreaseButton.addEventListener("click", function () {

    count--;

    counterElement.textContent = count;

});


/* =========================
   Dynamic Content
========================= */

const changeContentButton =
    document.getElementById("changeContentButton");

const dynamicText =
    document.getElementById("dynamicText");

const messages = [
    "JavaScript can change webpage content.",
    "You clicked the button!",
    "This text was updated dynamically.",
    "Interactive websites are more engaging.",
    "HTML + CSS + JavaScript = Interactive Webpage 🚀"
];

let messageIndex = 0;

changeContentButton.addEventListener("click", function () {

    dynamicText.textContent =
        messages[messageIndex];

    messageIndex++;

    if (messageIndex >= messages.length) {
        messageIndex = 0;
    }

});

