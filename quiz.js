// Function to check the user's answer
function checkAnswer() {
    // Step 1: Correct answer
    const correctAnswer = "4";

    // Step 2: Get user's selected answer
    const selectedOption = document.querySelector('input[name="quiz"]:checked');

    // Step 3: If no option selected
    if (!selectedOption) {
        document.getElementById("feedback").textContent = "Please select an answer first!";
        return;
    }

    const userAnswer = selectedOption.value;
    const feedback = document.getElementById("feedback");

    // Step 4: Compare answers
    if (userAnswer === correctAnswer) {
        feedback.textContent = "Correct! Well done.";
        feedback.style.color = "#28a745"; // green
    } else {
        feedback.textContent = "That's incorrect. Try again!";
        feedback.style.color = "#dc3545"; // red
    }
}

// Step 5: Add event listener to button
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
