
// ======================================
// FREDDY - THE FREQUENCY MASTER
// BLOCK 03 - FREQUENCY
// ======================================


// SCROLL

function scrollToSection(id) {

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// FREQUENCY DATABASE
// ======================================

const frequencyData = {

    always: {
        percentage: "100%",
        description: "An action happens all the time.",
        example: "I always study English."
    },

    usually: {
        percentage: "90%",
        description: "An action happens almost all the time.",
        example: "I usually help my family."
    },

    often: {
        percentage: "70%",
        description: "An action happens many times.",
        example: "We often travel."
    },

    sometimes: {
        percentage: "50%",
        description: "An action happens on some occasions.",
        example: "I sometimes cook."
    },

    occasionally: {
        percentage: "30%",
        description: "An action happens from time to time.",
        example: "I occasionally visit my friends."
    },

    rarely: {
        percentage: "10%",
        description: "An action happens very few times.",
        example: "They rarely complain."
    },

    never: {
        percentage: "0%",
        description: "An action does not happen at any time.",
        example: "He never forgets."
    }

};


// ======================================
// FREQUENCY METER
// ======================================

const meterLevels =
    document.querySelectorAll(".meter-level");


meterLevels.forEach(level => {

    level.addEventListener("click", function() {

        const selectedLevel =
            this.dataset.level;

        const data =
            frequencyData[selectedLevel];


        // Remove previous selection

        meterLevels.forEach(item => {
            item.classList.remove("active");
        });


        // Activate selected level

        this.classList.add("active");


        // Update information

        document.getElementById("meter-title")
            .textContent = selectedLevel.toUpperCase();

        document.getElementById("meter-percent")
            .textContent = data.percentage;

        document.getElementById("meter-description")
            .textContent =
                data.description + " " + data.example;

    });

});


// ======================================
// VERB CONJUGATION
// ======================================

const actionVerbs = {

    "study English": "studies English",

    "play soccer": "plays soccer",

    "watch TV": "watches TV",

    "cook": "cooks",

    "travel": "travels",

    "read books": "reads books",

    "exercise": "exercises",

    "help my family": "helps my family"

};


// ======================================
// BUILD SENTENCE
// ======================================

function buildSentence() {

    const subject =
        document.getElementById("subject").value;

    const action =
        document.getElementById("action").value;

    const frequency =
        document.getElementById("frequency").value;

    const result =
        document.getElementById("sentence-result");

    const feedback =
        document.getElementById("builder-feedback");


    // Validate fields

    if (!subject || !action || !frequency) {

        result.textContent =
            "Complete all the blocks!";

        feedback.textContent =
            "⚠️ Freddy needs all three pieces to build your routine.";

        feedback.style.color = "#d94b4b";

        return;

    }


    // Check third person singular

    const thirdPerson =
        ["He", "She"].includes(subject);


    // Conjugate action

    const finalAction = thirdPerson
        ? actionVerbs[action]
        : action;


    // Build sentence

    const sentence =
        `${subject} ${frequency} ${finalAction}.`;


    // Display sentence

    result.textContent = sentence;

    feedback.textContent =
        "🎉 Excellent! Freddy has successfully created your routine!";

    feedback.style.color = "#38a879";

}


// ======================================
// RESET BUILDER
// ======================================

function resetBuilder() {

    document.getElementById("subject").value = "";

    document.getElementById("action").value = "";

    document.getElementById("frequency").value = "";

    document.getElementById("sentence-result").textContent =
        "Your sentence will appear here...";

    document.getElementById("builder-feedback").textContent =
        "Freddy is waiting for your command!";

    document.getElementById("builder-feedback").style.color =
        "#827d91";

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
            "🎉 Perfect! ALWAYS means an action happens every day or every time!";

        feedback.style.color = "#38a879";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Try again! Think about an action that happens every day.";

        feedback.style.color = "#d94b4b";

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
