const questions = [
    {
        q: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Language",
            "None of these"
        ],
        answer: 0
    },
    {
        q: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        q: "Which is a JavaScript framework?",
        options: ["Django", "Laravel", "React", "Flask"],
        answer: 2
    },
    {
        q: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        q: "Which property is used to change text color in CSS?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: 2
    },
    {
        q: "Inside which HTML element do we put JavaScript?",
        options: ["<javascript>", "<js>", "<script>", "<code>"],
        answer: 2
    },
    {
        q: "Which symbol is used for comments in JavaScript?",
        options: ["//", "<!-- -->", "#", "**"],
        answer: 0
    },
    {
        q: "Which method prints output to console?",
        options: ["console.write()", "console.log()", "print()", "log.console()"],
        answer: 1
    },
    {
        q: "Which HTML attribute is used for inline styling?",
        options: ["style", "class", "font", "styles"],
        answer: 0
    },
    {
        q: "Which company developed JavaScript?",
        options: ["Microsoft", "Google", "Netscape", "Oracle"],
        answer: 2
    }
];

// DOM Elements
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result");
const scoreEl = document.getElementById("score");

let currentIndex = 0;
let score = 0;

// Load First Question
loadQuestion();

function loadQuestion() {
    nextBtn.disabled = true;
    optionsEl.innerHTML = "";

    const currentQuestion = questions[currentIndex];
    questionEl.textContent = `${currentIndex + 1}. ${currentQuestion.q}`;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option");

        button.addEventListener("click", () => selectAnswer(button, index));
        optionsEl.appendChild(button);
    });
}

function selectAnswer(selectedBtn, selectedIndex) {
    const correctIndex = questions[currentIndex].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
        allOptions[correctIndex].classList.add("correct");
    }

    nextBtn.disabled = false;
}

// Next Button Logic
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
}
const restartBtn = document.getElementById("restartBtn");

restartBtn.addEventListener("click", () => {
    window.location.reload();
});
