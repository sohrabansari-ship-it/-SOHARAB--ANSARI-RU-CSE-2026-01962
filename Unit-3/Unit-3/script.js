// Simple console confirmation and click highlight for Unit 3
const card = document.getElementById("studentCard");
console.log("Student Information Card loaded successfully.");

card.addEventListener("click", () => {
    card.style.borderColor = card.style.borderColor === "rgb(16, 185, 129)" ? "#2563eb" : "#10b981";
});
