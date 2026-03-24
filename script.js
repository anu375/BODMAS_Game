let questions = [{
        question: "8+2*3",
        correct: "2*3",
        options: ["8+2", "2*3"]
    },
    {
        question: "10-4/2",
        correct: "4/2",
        options: ["10-4", "4/2"]
    },
    {
        question: "6+3*2",
        correct: "3*2",
        options: ["6+3", "3*2"]
    }
];

let current = 0;
let score = 0;

function loadQuestion() {
    let q = questions[current];
    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";
    q.options.forEach(opt => {
        optionsHTML += `<button onclick="checkAnswer('${opt}')">${opt}</button>`;

    });

    document.getElementById("options").innerHTML = optionsHTML;

}

function checkAnswer(answer) {
    let correct = questions[current].correct;

    if (answer === correct) {
        document.getElementById("result").innerText = "Correct!";
        score++;
    } else {
        document.getElementById("result").innerText = "Wrong!";
    }

    document.getElementById("score").innerText = score;
}

function nextQuestion() {
    current++;

    if (current < questions.length) {
        loadQuestion();
        document.getElementById("result").innerText = "";

    } else {
        document.getElementById("question").innerText = "Game Over!";
        document.getElementById("options").innerHTML = "";
    }
}

function saveScore() {
    fetch("score.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: "score=" + score
        })
        .then(res => res.text())
        .then(data => alert(data));
}

loadQuestion();