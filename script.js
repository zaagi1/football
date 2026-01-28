document.getElementById("updateBtn").addEventListener("click", updateScore);

function updateScore() {
    let teamA = document.getElementById("teamA").value.trim();
    let teamB = document.getElementById("teamB").value.trim();
    let scoreA = document.getElementById("scoreA").value;
    let scoreB = document.getElementById("scoreB").value;
    let error = document.getElementById("error");
    let result = document.getElementById("result");

    // Validation
    if (teamA === "" || teamB === "" || scoreA === "" || scoreB === "") {
        error.textContent = "Please fill all fields";
        result.textContent = "";
        return;
    }

    if (scoreA < 0 || scoreB < 0) {
        error.textContent = "Goals cannot be negative";
        result.textContent = "";
        return;
    }

    error.textContent = "";

    scoreA = Number(scoreA);
    scoreB = Number(scoreB);

    if (scoreA > scoreB) {
        result.textContent = teamA + " wins (" + scoreA + " - " + scoreB + ")";
    } else if (scoreB > scoreA) {
        result.textContent = teamB + " wins (" + scoreB + " - " + scoreA + ")";
    } else {
        result.textContent = "Match Draw (" + scoreA + " - " + scoreB + ")";
    }
}