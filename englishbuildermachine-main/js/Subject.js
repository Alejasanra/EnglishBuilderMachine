// SCROLL TO SECTION

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

// SUBJECT BUILDER

const verbs = {
    "The cat": { verb: "sleeps", subjectEs: "El gato", verbEs: "duerme" },
    "She": { verb: "plays football", subjectEs: "Ella", verbEs: "juega al fútbol" },
    "My teacher": { verb: "explains English", subjectEs: "Mi profesor(a)", verbEs: "explica inglés" },
    "The dog": { verb: "runs", subjectEs: "El perro", verbEs: "corre" }
};

function selectSubject(subject) {
    const selected = document.getElementById("selected-subject");
    const selectedEs = document.getElementById("selected-subject-es");
    const sentenceSubject = document.getElementById("sentence-subject");
    const sentenceVerb = document.getElementById("sentence-verb");
    const sentenceSubjectEs = document.getElementById("sentence-subject-es");
    const sentenceVerbEs = document.getElementById("sentence-verb-es");
    const feedback = document.getElementById("builder-feedback");
    const sentence = verbs[subject];

    if (!selected || !selectedEs || !sentenceSubject || !sentenceVerb
        || !sentenceSubjectEs || !sentenceVerbEs || !feedback || !sentence) {
        return;
    }

    selected.textContent = subject;
    selectedEs.textContent = sentence.subjectEs;
    sentenceSubject.textContent = subject;
    sentenceVerb.textContent = sentence.verb;
    sentenceSubjectEs.textContent = sentence.subjectEs;
    sentenceVerbEs.textContent = sentence.verbEs;

    feedback.textContent = "Great! You selected the subject. / ¡Muy bien! Elegiste el sujeto.";

    document.querySelectorAll(".subject-option").forEach((button) => {
        button.classList.toggle("active", button.textContent.trim().includes(subject));
    });
}

// QUIZ SYSTEM

function checkAnswer(button, isCorrect) {
    const feedback = document.getElementById("quiz-feedback");

    if (!feedback) {
        return;
    }

    if (document.querySelector(".answer.correct, .answer.incorrect")) {
        return;
    }

    if (isCorrect) {
        button.classList.add("correct");
        feedback.textContent = "🎉 Excellent! The boy is the subject because he performs the action. / ¡Excelente! El niño es el sujeto porque realiza la acción.";
        feedback.style.color = "#38a75c";
    } else {
        button.classList.add("incorrect");
        feedback.textContent = "❌ Not quite! Ask yourself: WHO plays soccer? / ¿QUIÉN juega al fútbol?";
        feedback.style.color = "#df4545";
    }
}

// RESET QUIZ

function resetQuiz() {
    document.querySelectorAll(".answer").forEach((button) => {
        button.classList.remove("correct", "incorrect");
    });

    const feedback = document.getElementById("quiz-feedback");
    if (feedback) {
        feedback.textContent = "";
        feedback.style.color = "";
    }
}