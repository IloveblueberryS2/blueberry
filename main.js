const generateBtn = document.getElementById("generate");
const numbersContainer = document.querySelector(".numbers");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const body = document.body;

// Theme logic
const currentTheme = localStorage.getItem("theme");
if (currentTheme === "dark") {
    body.classList.add("dark-mode");
    themeIcon.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    themeIcon.textContent = isDark ? "☀️" : "🌙";
    localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Lotto logic
generateBtn.addEventListener("click", () => {
    numbersContainer.innerHTML = "";
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    const sortedNumbers = [...numbers].sort((a, b) => a - b);
    
    sortedNumbers.forEach((number, index) => {
        setTimeout(() => {
            const numberEl = document.createElement("div");
            numberEl.classList.add("number");
            numberEl.textContent = number;
            numbersContainer.appendChild(numberEl);
        }, index * 50); // Staggered animation
    });
});
