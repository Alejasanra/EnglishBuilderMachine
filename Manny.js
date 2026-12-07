
// ======================================
// MANNY - THE ACTION GUIDE
// ======================================


// SCROLL

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// MANNER OPTIONS
// ======================================

const mannerOptions = {

    style: [
        "carefully",
        "quickly",
        "slowly",
        "efficiently",
        "easily"
    ],

    tool: [
        "using a computer",
        "using JavaScript",
        "using a notebook",
        "using a pencil"
    ],

    practice: [
        "by reading books",
        "by practicing every day",
        "by listening to music",
        "by repeating sentences"
    ],

    path: [
        "through practice",
        "through experience",
        "through conversations",
        "through projects"
    ]

};


// ======================================
// UPDATE OPTIONS
// ======================================

function updateOptions() {

    const route = document.getElementById("route").value;

    const optionSelect =
        document.getElementById("manner-option");

    optionSelect.innerHTML =
        '<option value="">Choose an option</option>';

    if (!route) return;

    mannerOptions[route].forEach(option => {

        const newOption = document.createElement("option");

        newOption.value = option;
        newOption.textContent = option;

        optionSelect.appendChild(newOption);

    });

}


// ======================================
// VERB CONJUGATION
// ======================================

function conjugateAction(action, subject) {

    const isThirdPerson = ["She", "He"].includes(subject);

    const actions = {

        "study English": {
            first: "study English",
            third: "studies English"
        },

        "learn English": {
            first: "learn English",
            third: "learns English"
        },

        "work": {
            first: "work",
            third: "works"
        },

        "improve my skills": {
            first: "improve my skills",
            third: "improves her skills"
        },

        "write sentences": {
            first: "write sentences",
            third: "writes sentences"
        }

    };

    const selectedAction = actions[action];

    return isThirdPerson
        ? selectedAction.third
        : selectedAction.first;

}


// ======================================
// BUILD SENTENCE
// ======================================

function buildSentence() {

    const route = document.getElementById("route").value;

    const subject = document.getElementById("subject").value;

    const action = document.getElementById("action").value;

    const manner =
        document.getElementById("manner-option").value;

    const result =
        document.getElementById("sentence-result");

    const feedback =
        document.getElementById("builder-feedback");


    // Validate fields

    if (!route || !subject || !action || !manner) {

        result.textContent = "Complete all the blocks!";

        feedback.textContent =
            "⚠️ Manny needs all four pieces to build your sentence.";

        feedback.style.color = "#e95745";

        return;

    }


    // Check that the selected manner belongs to the route

    if (!mannerOptions[route].includes(manner)) {

        result.textContent = "Choose the correct route!";

        feedback.textContent =
            "⚠️ Your manner option does not match the selected category.";

        feedback.style.color = "#e95745";

        return;

    }


    // Get conjugated action

    const finalAction = conjugateAction(action, subject);


    // Build sentence

    const sentence =
        `${subject} ${finalAction} ${manner}.`;


    // Display result

    result.textContent = sentence;

    feedback.textContent =
        "🎉 Great job! Manny helped you describe HOW the action happens!";

    feedback.style.color = "#36aa68";

}


// ======================================
// RESET BUILDER
// ======================================

function resetBuilder() {

    document.getElementById("route").value = "";

    document.getElementById("subject").value = "";

    document.getElementById("action").value = "";

    document.getElementById("manner-option").innerHTML =
        '<option value="">Choose an option</option>';

    document.getElementById("sentence-result").textContent =
        "Your sentence will appear here...";

    document.getElementById("builder-feedback").textContent =
        "Manny is waiting for you!";

    document.getElementById("builder-feedback").style.color =
        "#7c899d";

}


// ======================================
// QUIZ SYSTEM
// ======================================

function checkAnswer(button, isCorrect) {

    const feedback =
        document.getElementById("quiz-feedback");

    // Prevent multiple answers

    if (document.querySelector(".answer.correct, .answer.incorrect")) {
        return;
    }

    if (isCorrect) {

        button.classList.add("correct");

        feedback.textContent =
            "🎉 Excellent! BY + VERB-ING belongs to the PRACTICE route!";

        feedback.style.color = "#36aa68";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Try again! Look at the structure BY + VERB-ING.";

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
