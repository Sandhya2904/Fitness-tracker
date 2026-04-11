let totalCalories = 0;
let totalSteps = 0;
window.onload = function() {
let totalCalories = localStorage.getItem("calories") || 0;
let totalSteps = localStorage.getItem("steps") || 0;

totalCalories = parseInt(totalCalories);
totalSteps = parseInt(totalSteps);
document.getElementById("totalCalories").innerText =
    "Total Calories: " + totalCalories;

document.getElementById("totalSteps").innerText =
    "Total Steps: " + totalSteps;
};
function addWorkout() {
    totalCalories += calories;

localStorage.setItem("calories", totalCalories);

document.getElementById("totalCalories").innerText =
    "Total Calories: " + totalCalories;
}

function addSteps() {
    totalSteps += steps;

localStorage.setItem("steps", totalSteps);

document.getElementById("totalSteps").innerText =
    "Total Steps: " + totalSteps;
}

function getSuggestion() {
    let suggestion = "";

    if (totalSteps < 2000 && totalCalories < 150) {
        suggestion = "😴 You are inactive today. Try light walking or stretching.";
    } 
    else if (totalSteps < 5000) {
        suggestion = "🚶 You should walk more. Aim for at least 8000 steps.";
    } 
    else if (totalCalories < 300) {
        suggestion = "🏃 Try a cardio workout like running or cycling.";
    } 
    else if (totalCalories > 800) {
        suggestion = "🔥 High activity! Take proper rest and hydrate.";
    } 
    else {
        suggestion = "💪 Great job! Maintain this consistency.";
    }

    document.getElementById("aiOutput").innerText = suggestion;
}