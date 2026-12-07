
const questions = [
    {
        question: "1. What is a digital arrest scam?",
        options: [
            "An official police procedure",
            "A cyber fraud involving fake law enforcement identities",
            "A government verification process",
            "A normal video conference"
        ],
        answer: 1,
        explanation: "Scammers impersonate law enforcement officials to frighten people and demand money or sensitive information."
    },
    {
        question: "2. Someone calls claiming you are involved in a criminal case and demands money. What should you do?",
        options: [
            "Transfer the money immediately",
            "Share your bank details",
            "Stay calm and independently verify the claim",
            "Follow every instruction"
        ],
        answer: 2,
        explanation: "Do not make payments under pressure. Verify the claim through independently obtained official contact details."
    },
    {
        question: "3. Which of these is a warning sign of a digital arrest scam?",
        options: [
            "A normal college notification",
            "Threats of immediate arrest over a video call",
            "A regular email newsletter",
            "A birthday message"
        ],
        answer: 1,
        explanation: "Threats of immediate arrest over calls are a common intimidation tactic."
    },
    {
        question: "4. Should you share your OTP with someone claiming to be a police officer?",
        options: [
            "Yes",
            "Only during video calls",
            "Only if they show an ID",
            "No"
        ],
        answer: 3,
        explanation: "Never share your OTP, password or banking credentials with anyone."
    },
    {
        question: "5. What should you do if someone tells you not to inform your family about an investigation?",
        options: [
            "Keep it secret",
            "Inform a trusted person and verify independently",
            "Transfer money",
            "Share personal documents"
        ],
        answer: 1,
        explanation: "Scammers often use secrecy to isolate victims. Speak to someone you trust."
    },
    {
        question: "6. Which number is India's cyber financial fraud helpline?",
        options: [
            "100",
            "101",
            "1930",
            "108"
        ],
        answer: 2,
        explanation: "1930 is India's helpline for reporting financial cyber fraud."
    },
    {
        question: "7. What should you do after discovering a suspected cyber fraud?",
        options: [
            "Ignore it",
            "Delete all evidence",
            "Report it through official cybercrime channels",
            "Send more money"
        ],
        answer: 2,
        explanation: "Preserve relevant evidence and report suspected cybercrime through the official portal or helpline."
    },
    {
        question: "8. What is the safest response to a suspicious call?",
        options: [
            "Panic and follow instructions",
            "Share personal information",
            "Transfer money",
            "End the suspicious interaction and verify independently"
        ],
        answer: 3,
        explanation: "Stay calm, do not share information or transfer money, and independently verify the caller."
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const numberElement = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");
const feedbackElement = document.getElementById("feedback");
const submitBtn = document.getElementById("submitBtn");
const nextBtn = document.getElementById("nextBtn");
const finalResult = document.getElementById("finalResult");

function loadQuestion() {

    const q = questions[currentQuestion];

    selectedAnswer = null;
    answered = false;

    numberElement.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent = q.question;

    optionsElement.innerHTML = "";

    feedbackElement.innerHTML = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";
        button.type = "button";

        button.addEventListener("click", () => {

            if (answered) return;

            selectedAnswer = index;

            document.querySelectorAll(".option").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

        });

        optionsElement.appendChild(button);

    });

    submitBtn.hidden = false;
    submitBtn.disabled = false;
    nextBtn.hidden = true;

}

function submitAnswer() {

    if (selectedAnswer === null) {
        feedbackElement.textContent =
            "Please select an answer first.";
        return;
    }

    if (answered) return;

    answered = true;

    const q = questions[currentQuestion];

    const options = document.querySelectorAll(".option");

    if (selectedAnswer === q.answer) {

        score++;

        feedbackElement.innerHTML =
            "<strong>✓ Correct Answer!</strong>";

    } else {

        feedbackElement.innerHTML =
            "<strong>✗ Incorrect Answer.</strong>";

    }

    options.forEach((button, index) => {

        button.classList.add("disabled");

        if (index === q.answer) {
            button.classList.add("correct");
        }

        if (index === selectedAnswer && index !== q.answer) {
            button.classList.add("incorrect");
        }

    });

    feedbackElement.innerHTML +=
        `<p>${q.explanation}</p>`;

    submitBtn.hidden = true;
    nextBtn.hidden = false;

    if (currentQuestion === questions.length - 1) {
        nextBtn.textContent = "View Results";
    } else {
        nextBtn.textContent = "Next Question →";
    }

}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }

}

function showResults() {

    document.querySelector(".quiz-top").hidden = true;
    document.querySelector(".progress-track").hidden = true;
    questionElement.hidden = true;
    optionsElement.hidden = true;
    feedbackElement.hidden = true;
    submitBtn.hidden = true;
    nextBtn.hidden = true;

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    let message;

    if (percentage >= 80) {
        message = "Excellent! You have a strong understanding of cyber safety.";
    } else if (percentage >= 50) {
        message = "Good effort! Keep learning to improve your awareness.";
    } else {
        message = "Keep practising! Review the Learn module and try again.";
    }

    finalResult.innerHTML = `
        <h2>Quiz Completed!</h2>
        <div class="score">${score}/${questions.length}</div>
        <h3>${percentage}% Score</h3>
        <p>${message}</p>
        <button class="quiz-btn" onclick="restartQuiz()">
            Retake Quiz ↻
        </button>
        <br>
        <a href="learn.html" class="btn primary-btn"
           style="display:inline-block;margin-top:15px;">
            Review Learning Module
        </a>
    `;

}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;
    answered = false;

    document.querySelector(".quiz-top").hidden = false;
    document.querySelector(".progress-track").hidden = false;
    questionElement.hidden = false;
    optionsElement.hidden = false;
    feedbackElement.hidden = false;

    finalResult.innerHTML = "";

    loadQuestion();

}

submitBtn.addEventListener("click", submitAnswer);
nextBtn.addEventListener("click", nextQuestion);

loadQuestion();
