
// Display greeting based on time
const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.innerText = "Good morning, I am Tanusri";
} 
else if (currentHour < 17) {
    greeting.innerText = "Good afternoon, I am Tanusri";
} 
else {
    greeting.innerText = "Good evening, I am Tanusri";
}


// Dark Mode Toggle
const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.innerText = "Light";
    } 
    else {
        themeButton.innerText = "Dark";
    }

});


// Smooth Scrolling
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// Display current year in footer
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>© ${new Date().getFullYear()} TANUSRI. All Rights Reserved.</p>
        <p>Designed by TANUSRI</p>
    `;
}
