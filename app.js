let current = generateProblem();

document.getElementById("question").innerText = current.question;

function checkAnswer() {
    let user = Number(document.getElementById("answer").value);

    if (Math.abs(user - current.answer) < 0.0001) {
        document.getElementById("feedback").innerText = "Correct!";
    } else {
        document.getElementById("feedback").innerText = "Try again";
    }

    current = generateProblem();
    document.getElementById("question").innerText = current.question;
}
