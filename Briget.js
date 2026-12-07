
// ======================================
// BRIDGET - THE CONNECTOR
// ENGLISH BUILDER MACHINE
// ======================================


// SCROLL BETWEEN SECTIONS

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// CONNECTOR INFORMATION
// ======================================

const connectorInfo = {

    and: {
        hint: "AND adds two related ideas.",
        feedback: "You connected two related ideas!"
    },

    but: {
        hint: "BUT introduces a contrast.",
        feedback: "Great! You expressed a contrast."
    },

    or: {
        hint: "OR presents an alternative or choice.",
        feedback: "You presented an alternative!"
    },

    so: {
        hint: "SO introduces a result or consequence.",
        feedback: "Excellent! You connected an action to its result."
    },

    because: {
        hint: "BECAUSE introduces a reason + subject + verb.",
        feedback: "Great! You explained the reason."
    },

    although: {
        hint: "ALTHOUGH introduces a contrast between ideas.",
        feedback: "You connected contrasting ideas!"
    },

    if: {
        hint: "IF introduces a condition.",
        feedback: "Excellent! You expressed a condition."
    },

    when: {
        hint: "WHEN introduces a time or moment.",
        feedback: "You connected ideas in time!"
    },

    since: {
        hint: "SINCE can introduce a reason or a starting point in time.",
        feedback: "Great! You used SINCE to connect ideas."
    },

    as: {
        hint: "AS can introduce a reason or describe two simultaneous actions.",
        feedback: "You connected the ideas with AS!"
    },

    "due to": {
        hint: "DUE TO is followed by a noun or noun phrase.",
        feedback: "Excellent! You introduced a cause."
    }

};


// ======================================
// UPDATE CONNECTOR HINT
// ======================================

function updateConnectorHint() {

    const connector = document.getElementById("connector").value;

    const hint = document.getElementById("connector-hint");

    if (!connector) {

        hint.textContent =
            "Select a connector to see its function.";

        return;

    }

    hint.textContent = connectorInfo[connector].hint;

}


// ======================================
// BUILD CONNECTED SENTENCE
// ======================================

function buildConnection() {

    const firstIdea =
        document.getElementById("idea-one").value;

    const connector =
        document.getElementById("connector").value;

    const secondIdea =
        document.getElementById("idea-two").value;

    const result =
        document.getElementById("connection-result");

    const feedback =
        document.getElementById("connection-feedback");


    // CHECK EMPTY FIELDS

    if (!firstIdea || !connector || !secondIdea) {

        result.textContent =
            "Complete all the fields first!";

        feedback.textContent =
            "⚠️ Choose two ideas and one connector.";

        feedback.style.color = "#d84d4d";

        return;

    }


    let sentence = "";


    // SPECIAL CASE: DUE TO + NOUN PHRASE

    if (connector === "due to") {

        let cause = secondIdea;

        if (secondIdea === "it was raining") {
            cause = "the rain";
        }

        if (secondIdea === "she was sick") {
            cause = "her illness";
        }

        if (secondIdea === "I want to improve") {
            cause = "my desire to improve";
        }

        if (secondIdea === "I learn new words") {
            cause = "vocabulary practice";
        }

        if (secondIdea === "we can win") {
            cause = "our teamwork";
        }

        if (secondIdea === "he continued working") {
            cause = "his determination";
        }

        sentence = `${firstIdea} due to ${cause}.`;

    }


    // AND

    else if (connector === "and") {

        sentence = `${firstIdea} and ${secondIdea}.`;

    }


    // BUT

    else if (connector === "but") {

        sentence = `${firstIdea}, but ${secondIdea}.`;

    }


    // OR

    else if (connector === "or") {

        sentence = `${firstIdea}, or ${secondIdea}.`;

    }


    // SO

    else if (connector === "so") {

        sentence = `${firstIdea}, so ${secondIdea}.`;

    }


    // BECAUSE

    else if (connector === "because") {

        sentence = `${firstIdea} because ${secondIdea}.`;

    }


    // ALTHOUGH

    else if (connector === "although") {

        sentence = `${firstIdea}, although ${secondIdea}.`;

    }


    // IF

    else if (connector === "if") {

        sentence = `If ${secondIdea}, ${firstIdea.toLowerCase()}.`;

    }


    // WHEN

    else if (connector === "when") {

        sentence = `${firstIdea} when ${secondIdea}.`;

    }


    // SINCE

    else if (connector === "since") {

        sentence = `${firstIdea} since ${secondIdea}.`;

    }


    // AS

    else if (connector === "as") {

        sentence = `${firstIdea} as ${secondIdea}.`;

    }


    // DISPLAY RESULT

    result.textContent = sentence;

    feedback.textContent =
        "🔗 " + connectorInfo[connector].feedback;

    feedback.style.color = "#37a66c";

}


// ======================================
// RESET BUILDER
// ======================================

function resetBuilder() {

    document.getElementById("idea-one").value = "";

    document.getElementById("connector").value = "";

    document.getElementById("idea-two").value = "";

    document.getElementById("connection-result").textContent =
        "Your sentence will appear here...";

    document.getElementById("connection-feedback").textContent =
        "Choose two ideas and a connector!";

    document.getElementById("connection-feedback").style.color =
        "#78849a";

    updateConnectorHint();

}


// ======================================
// QUIZ SYSTEM
// ======================================

function checkAnswer(button, isCorrect) {

    const feedback =
        document.getElementById("quiz-feedback");


    // PREVENT MULTIPLE ANSWERS

    if (
        document.querySelector(
            ".answer.correct, .answer.incorrect"
        )
    ) {

        return;

    }


    if (isCorrect) {

        button.classList.add("correct");

        feedback.textContent =
            "🎉 Excellent! SO introduces a result or consequence.";

        feedback.style.color = "#37a66c";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Try again! Think about the result of being hungry.";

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
