const generateBtn = document.getElementById("generate");
const numbersContainer = document.querySelector(".numbers");

generateBtn.addEventListener("click", () => {
    numbersContainer.innerHTML = "";
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    const sortedNumbers = [...numbers].sort((a, b) => a - b);
    for (const number of sortedNumbers) {
        const numberEl = document.createElement("div");
        numberEl.classList.add("number");
        numberEl.textContent = number;
        numbersContainer.appendChild(numberEl);
    }
});
