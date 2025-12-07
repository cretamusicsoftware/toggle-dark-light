 // Select the body element
 const body = document.querySelector("body"),
 // Select the toggle button
 toggle = document.querySelector(".toggle");

// Get saved theme mode from localStorage
let getMode = localStorage.getItem("mode");

// If the stored mode is dark, apply dark theme on page load
if (getMode && getMode === "dark") {
body.classList.add("dark");      // Enable dark mode styles
toggle.classList.add("active");  // Animate toggle button
}

// Handle click event to toggle dark and light modes
toggle.addEventListener("click", () => {
body.classList.toggle("dark");   // Toggle dark class on body

// Check current mode and store preference in localStorage
if (!body.classList.contains("dark")) {
return localStorage.setItem("mode", "light");
}
localStorage.setItem("mode", "dark");
});

// Toggle the active state of the button for animation
toggle.addEventListener("click", () => 
toggle.classList.toggle("active")
);