
// ======================================
// PIRRY'S EXPLORER - PLACE BLOCK
// ======================================


// SCROLL

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// LOCATION DATABASE
// ======================================

const locations = {

    in: [
        "the city",
        "a room",
        "a box",
        "the park",
        "the GCA",
        "the building"
    ],

    on: [
        "the table",
        "the floor",
        "the street",
        "the pavement",
        "the skateboard",
        "the road"
    ],

    at: [
        "the park",
        "the entrance",
        "the station",
        "the meeting point",
        "the fountain",
        "the bus stop"
    ]

};


// ======================================
// UPDATE LOCATION OPTIONS
// ======================================

function updatePlaces() {

    const preposition =
        document.getElementById("preposition").value;

    const locationSelect =
        document.getElementById("location");

    locationSelect.innerHTML =
        '<option value="">Choose a location</option>';

    if (!preposition) return;

    locations[preposition].forEach(place => {

        const option = document.createElement("option");

        option.value = place;
        option.textContent = place;

        locationSelect.appendChild(option);

    });

}


// ======================================
// BUILD SENTENCE
// ======================================

function buildSentence() {

    const subject =
        document.getElementById("subject").value;

    const verb =
        document.getElementById("verb").value;

    const preposition =
        document.getElementById("preposition").value;

    const location =
        document.getElementById("location").value;

    const result =
        document.getElementById("sentence-result");

    const feedback =
        document.getElementById("builder-feedback");


    // Validate fields

    if (!subject || !verb || !preposition || !location) {

        result.textContent = "Complete all the blocks!";

        feedback.textContent =
            "⚠️ Pirry needs all four pieces to find your location.";

        feedback.style.color = "#e95745";

        return;

    }


    // Verify the selected location

    if (!locations[preposition].includes(location)) {

        result.textContent = "Choose another location!";

        feedback.textContent =
            "⚠️ This location does not match your selected preposition.";

        feedback.style.color = "#e95745";

        return;

    }


    // Build sentence

    const sentence =
        `${subject} ${verb} ${preposition} ${location}.`;


    // Display result

    result.textContent = sentence;

    feedback.textContent =
        "🎉 Great discovery! You found the correct location!";

    feedback.style.color = "#36a66b";

}


// ======================================
// RESET BUILDER
// ======================================

function resetBuilder() {

    document.getElementById("subject").value = "";

    document.getElementById("verb").value = "";

    document.getElementById("preposition").value = "";

    document.getElementById("location").innerHTML =
        '<option value="">Choose a location</option>';

    document.getElementById("sentence-result").textContent =
        "Your sentence will appear here...";

    document.getElementById("builder-feedback").textContent =
        "Pirry is waiting for your discovery!";

    document.getElementById("builder-feedback").style.color =
        "#7b8995";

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
            "🎉 Excellent! ON is used because the book is on a surface!";

        feedback.style.color = "#36a66b";

    } else {

        button.classList.add("incorrect");

        feedback.textContent =
            "❌ Not quite! Think about the surface of the table.";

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
