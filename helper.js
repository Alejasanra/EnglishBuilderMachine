
// ======================================
// HELPER - THE AUXILIARY MASTER
// ======================================


// SCROLL

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// SENTENCE BUILDER
// ======================================

function buildSentence() {

    const subject = document.getElementById("subject").value;
    const auxiliary = document.getElementById("auxiliary").value;
    const verb = document.getElementById("main-verb").value;

    const result = document.getElementById("sentence-result");
    const feedback = document.getElementById("builder-feedback");

    // Check empty fields

    if (!subject || !auxiliary || !verb) {

        result.textContent = "Complete all three blocks!";

        feedback.textContent =
            "⚠️ Helper needs a subject, an auxiliary and a verb.";

        feedback.style.color = "#e94d4d";

        return;
    }

    // Subject agreement

    const singularSubjects = ["She", "He"];

    const pluralSubjects = ["They", "We", "You"];

    if (auxiliary === "am" && subject !== "I") {

        return showError(
            "Use AM only with I."
        );

    }

    if (auxiliary === "is" && !singularSubjects.includes(subject)) {

        return showError(
            "Use IS with She or He."
        );

    }

    if (auxiliary === "are" && !pluralSubjects.includes(subject)) {

        return showError(
            "Use ARE with You, We or They."
        );

    }

    if (auxiliary === "does" && !singularSubjects.includes(subject)) {

        return showError(
            "Use DOES with She or He."
        );

    }

    if (auxiliary === "do" && !["I", "You", "We", "They"].includes(subject)) {

        return showError(
            "Use DO with I, You, We or They."
        );

    }

    if (auxiliary === "has" && !singularSubjects.includes(subject)) {

        return showError(
            "Use HAS with She or He."
        );

    }

    if (auxiliary === "have" && !["I", "You", "We", "They"].includes(subject)) {

        return showError(
            "Use HAVE with I, You, We or They."
        );

    }

    // Verb compatibility

    const beVerbs = [
        "am", "is", "are"
    ];

    const haveVerbs = [
        "have", "has"
    ];

    const modalVerbs = [
        "can", "will", "should", "must"
    ];

    const doVerbs = [
        "do", "does"
    ];

    // BE + verb-ing

    if (beVerbs.includes(auxiliary)) {

        if (!["studying", "playing", "working"].includes(verb)) {

            return showError(
                "BE needs an -ING verb in this activity. Try studying, playing or working."
            );

        }

    }

    // HAVE + past participle

    if (haveVerbs.includes(auxiliary)) {

        if (verb !== "finished") {

            return showError(
                "HAVE needs a past participle. Try FINISHED."
            );

        }

    }

    // DO + base form

    if (doVerbs.includes(auxiliary)) {

        if (!["study", "help"].includes(verb)) {

            return showError(
                "DO and DOES need a base verb. Try STUDY or HELP."
            );

        }

    }

    // MODAL + base form

    if (modalVerbs.includes(auxiliary)) {

        if (!["study", "help", "call"].includes(verb)) {

            return showError(
                "Modal verbs need a base verb. Try STUDY, HELP or CALL."
            );

        }

    }

    // Generate final sentence

    let sentence = `${subject} ${auxiliary} ${verb}.`;

    // Display result

    result.textContent = sentence;

    feedback.textContent =
        "🎉 Excellent! Helper connected all the blocks correctly!";

    feedback.style.color = "#37a866";

}


// ======================================
// ERROR MESSAGE
// ======================================

function showError(message) {

    const result = document.getElementById("sentence-result");

    const feedback = document.getElementById("builder-feedback");

    result.textContent = "Let's fix the sentence!";

    feedback.textContent = "⚠️ " + message;

    feedback.style.color = "#e94d4d";

}


// ======================================
// QUIZ SYSTEM
// ======================================

function checkAnswer(button, isCorrect) {

    const feedback =
        document.getElementById("quiz-feedback");

    // Prevent answering more than once

    if (document.querySelector(".answer.correct, .answer.incorrect")) {
        return;
    }

    if (isCorrect) {

        button.classList.add("correct");

        feedback.textContent =
            "🎉 Correct! SHE + IS + STUDYING. Great job!";

        feedback.style.color = "#37a866";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Try again! Remember: SHE goes with IS.";

        feedback.style.color = "#e94d4d";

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
