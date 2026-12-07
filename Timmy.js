
// ======================================
// TIMMY'S TIME NAVIGATOR
// BLOCK 08 - PREPOSITIONS OF TIME
// ======================================


// SCROLL

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// TIME EXPRESSIONS DATABASE
// ======================================

const timeExpressions = {

    in: [
        "2024",
        "the 21st century",
        "the morning",
        "winter",
        "three days",
        "July",
        "the afternoon",
        "the evening"
    ],

    on: [
        "Monday",
        "October 1st",
        "my birthday",
        "Christmas",
        "the weekend",
        "Friday",
        "New Year's Day",
        "Sunday morning"
    ],

    at: [
        "7:00 AM",
        "noon",
        "night",
        "the moment",
        "lunchtime",
        "midnight",
        "sunrise",
        "sunset"
    ]

};


// ======================================
// UPDATE TIME OPTIONS
// ======================================

function updateTimes() {

    const preposition =
        document.getElementById("preposition").value;

    const timeSelect =
        document.getElementById("time");

    timeSelect.innerHTML =
        '<option value="">Choose a time</option>';

    if (!preposition) return;

    timeExpressions[preposition].forEach(expression => {

        const option = document.createElement("option");

        option.value = expression;
        option.textContent = expression;

        timeSelect.appendChild(option);

    });

}


// ======================================
// VERB CONJUGATION
// ======================================

function conjugateAction(action, subject) {

    const thirdPerson = ["She", "He"].includes(subject);

    const actions = {

        "study English": {
            normal: "study English",
            third: "studies English"
        },

        "work": {
            normal: "work",
            third: "works"
        },

        "play soccer": {
            normal: "play soccer",
            third: "plays soccer"
        },

        "visit my family": {
            normal: "visit my family",
            third: "visits her family"
        },

        "go to school": {
            normal: "go to school",
            third: "goes to school"
        },

        "travel": {
            normal: "travel",
            third: "travels"
        }

    };

    return thirdPerson
        ? actions[action].third
        : actions[action].normal;

}


// ======================================
// BUILD SENTENCE
// ======================================

function buildSentence() {

    const subject =
        document.getElementById("subject").value;

    const action =
        document.getElementById("action").value;

    const preposition =
        document.getElementById("preposition").value;

    const time =
        document.getElementById("time").value;

    const result =
        document.getElementById("sentence-result");

    const feedback =
        document.getElementById("builder-feedback");


    // Validate fields

    if (!subject || !action || !preposition || !time) {

        result.textContent = "Complete all the blocks!";

        feedback.textContent =
            "⚠️ Timmy needs all four pieces to travel through time.";

        feedback.style.color = "#e95745";

        return;

    }


    // Verify selected time expression

    if (!timeExpressions[preposition].includes(time)) {

        result.textContent = "Choose another time expression!";

        feedback.textContent =
            "⚠️ This time expression does not match your preposition.";

        feedback.style.color = "#e95745";

        return;

    }


    // Conjugate verb

    const finalAction =
        conjugateAction(action, subject);


    // Build sentence

    const sentence =
        `${subject} ${finalAction} ${preposition} ${time}.`;


    // Display result

    result.textContent = sentence;

    feedback.textContent =
        "🎉 Amazing! Timmy helped you travel to the correct moment!";

    feedback.style.color = "#42934f";

}


// ======================================
// RESET BUILDER
// ======================================

function resetBuilder() {

    document.getElementById("subject").value = "";

    document.getElementById("action").value = "";

    document.getElementById("preposition").value = "";

    document.getElementById("time").innerHTML =
        '<option value="">Choose a time</option>';

    document.getElementById("sentence-result").textContent =
        "Your sentence will appear here...";

    document.getElementById("builder-feedback").textContent =
        "Timmy is waiting for your journey!";

    document.getElementById("builder-feedback").style.color =
        "#897f73";

}


// ======================================
// QUIZ SYSTEM
// ======================================

function checkAnswer(button, isCorrect) {

    const feedback =
        document.getElementById("quiz-feedback");

    // Prevent multiple answers

    if (document.querySelector(
        ".answer.correct, .answer.incorrect"
    )) {
        return;
    }


    if (isCorrect) {

        button.classList.add("correct");

        feedback.textContent =
            "🎉 Excellent! AT is used with precise times, such as 7:00 AM!";

        feedback.style.color = "#42934f";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Not quite! Remember: AT is used with exact times.";

        feedback.style.color = "#e95745";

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
