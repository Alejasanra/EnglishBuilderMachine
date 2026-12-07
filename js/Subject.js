// SCROLL TO SECTION

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}


// SUBJECT BUILDER

const verbs = {
    "The cat": "sleeps",
    "She": "plays football",
    "My teacher": "explains English",
    "The dog": "runs"
};

function selectSubject(subject) {

    const selected = document.getElementById("selected-subject");
    const sentenceSubject = document.getElementById("sentence-subject");
    const sentenceVerb = document.getElementById("sentence-verb");
    const feedback = document.getElementById("builder-feedback");

    selected.textContent = subject;
    sentenceSubject.textContent = subject;
    sentenceVerb.textContent = verbs[subject];

    feedback.textContent = "Great! You have selected the subject of your sentence.";

    // Highlight selected button

    document.querySelectorAll(".subject-option").forEach(button => {
        button.classList.remove("active");

        if (button.textContent.trim().includes(subject)) {
            button.classList.add("active");
        }
    });
}


// QUIZ SYSTEM

function checkAnswer(button, isCorrect) {

    const feedback = document.getElementById("quiz-feedback");
    const answers = document.querySelectorAll(".answer");

    // Prevent multiple attempts after answering

    if (document.querySelector(".answer.correct, .answer.incorrect")) {
        return;
    }

    if (isCorrect) {

        button.classList.add("correct");

        feedback.textContent =
            "🎉 Excellent! The boy is the subject because he performs the action.";

        feedback.style.color = "#38a75c";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Not quite! Ask yourself: WHO plays soccer?";

        feedback.style.color = "#df4545";
    }
}


// RESET QUIZ

function resetQuiz() {

    document.querySelectorAll(".answer").forEach(button => {
        button.classList.remove("correct", "incorrect");
    });

    document.getElementById("quiz-feedback").textContent = "";
}