
// ======================================
// REASON MASTER - ENGLISH BUILDER MACHINE
// ======================================


// SCROLL

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// REASON BUILDER
// ======================================

function buildSentence() {

    const action = document.getElementById("action").value;

    const expression = document.getElementById("expression").value;

    const purpose = document.getElementById("purpose").value;

    const result = document.getElementById("sentence-result");

    const feedback = document.getElementById("builder-feedback");


    // Check empty fields

    if (!action || !expression || !purpose) {

        result.textContent = "Complete all the fields first!";

        feedback.textContent =
            "⚠️ Select an action, an expression and a purpose.";

        feedback.style.color = "#d84d4d";

        return;

    }


    // Define the grammatical structure of each purpose

    const clauses = [
        "I have free time",
        "I can win",
        "I want to learn"
    ];

    const infinitives = [
        "improve my skills",
        "travel"
    ];

    const nouns = [
        "a better future"
    ];


    let sentence = "";


    // BECAUSE + CLAUSE

    if (expression === "because") {

        if (!clauses.includes(purpose)) {

            showError(
                "Because needs a complete clause (subject + verb)."
            );

            return;

        }

        sentence = `${action} because ${purpose}.`;

    }


    // TO + BASE VERB

    else if (expression === "to") {

        if (!infinitives.includes(purpose)) {

            showError(
                "To needs a base verb, such as improve or travel."
            );

            return;

        }

        sentence = `${action} to ${purpose}.`;

    }


    // IN ORDER TO + BASE VERB

    else if (expression === "in order to") {

        if (!infinitives.includes(purpose)) {

            showError(
                "In order to needs a base verb."
            );

            return;

        }

        sentence = `${action} in order to ${purpose}.`;

    }


    // SO THAT + CLAUSE

    else if (expression === "so that") {

        if (!clauses.includes(purpose)) {

            showError(
                "So that needs a complete clause (subject + verb)."
            );

            return;

        }

        sentence = `${action} so that ${purpose}.`;

    }


    // FOR + NOUN

    else if (expression === "for") {

        if (!nouns.includes(purpose)) {

            showError(
                "For needs a noun or noun phrase."
            );

            return;

        }

        sentence = `${action} for ${purpose}.`;

    }


    // SHOW FINAL SENTENCE

    result.textContent = sentence;

    feedback.textContent =
        "🎉 Excellent! Your sentence is ready!";

    feedback.style.color = "#37a66c";

}


// ======================================
// ERROR MESSAGE
// ======================================

function showError(message) {

    const result = document.getElementById("sentence-result");

    const feedback = document.getElementById("builder-feedback");

    result.textContent = "Check your sentence structure!";

    feedback.textContent = "⚠️ " + message;

    feedback.style.color = "#d84d4d";

}


// ======================================
// RESET BUILDER
// ======================================

function resetBuilder() {

    document.getElementById("action").value = "";

    document.getElementById("expression").value = "";

    document.getElementById("purpose").value = "";

    document.getElementById("sentence-result").textContent =
        "Your sentence will appear here...";

    document.getElementById("builder-feedback").textContent =
        "Configure the machine to begin!";

    document.getElementById("builder-feedback").style.color =
        "#78849a";

}


// ======================================
// QUIZ SYSTEM
// ======================================

function checkAnswer(button, isCorrect) {

    const feedback = document.getElementById("quiz-feedback");

    const answers = document.querySelectorAll(".answer");


    // Prevent multiple attempts

    if (document.querySelector(".answer.correct, .answer.incorrect")) {

        return;

    }


    if (isCorrect) {

        button.classList.add("correct");

        feedback.textContent =
            "🎉 Excellent! TO + BASE VERB expresses purpose.";

        feedback.style.color = "#37a66c";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Try again! Ask yourself: What is the purpose of studying?";

        feedback.style.color = "#d84d4d";

    }

}


// ======================================
// RESET QUIZ
// ======================================

function resetQuiz() {

    document.querySelectorAll(".answer").forEach(button => {

        button.classList.remove("correct", "incorrect");

    });

    document.getElementById("quiz-feedback").textContent = "";

}
