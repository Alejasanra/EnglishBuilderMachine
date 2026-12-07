/* =========================================
   THE ENGLISH BUILDER MACHINE
   JAVASCRIPT
========================================= */


/* =========================================
   MOBILE MENU
========================================= */

const menuToggleBtn = document.getElementById("menuToggleBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuToggleBtn && mobileMenu) {

    menuToggleBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("hidden");

        const icon = menuToggleBtn.querySelector("i");

        if (mobileMenu.classList.contains("hidden")) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        } else {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        }

    });

}


/* =========================================
   GENERAL MODAL FUNCTION
========================================= */

function toggleModal(modalId) {

    const modal = document.getElementById(modalId);

    if (!modal) return;

    modal.classList.toggle("hidden");

}


/* =========================================
   HERO INTERACTIVE BLOCKS
========================================= */

function revealHeroBlock(title, description, colorClass) {

    const titleElement = document.getElementById("heroBlockTitle");
    const descriptionElement = document.getElementById("heroBlockDesc");

    if (!titleElement || !descriptionElement) return;

    titleElement.textContent = "🎯 " + title;
    descriptionElement.textContent = description;

    titleElement.className =
        "font-bold block mb-1 text-brand-yellow";

}


/* =========================================
   SENTENCE BUILDER
========================================= */

const presets = {

    1: {
        subject: "I",
        aux: "",
        frq: "usually",
        verb: "study",
        object: "English",
        descriptors: "",
        questions: "",
        time: "every day",
        purpose: "",
        bridge: ""
    },

    2: {
        subject: "you",
        aux: "Do",
        frq: "",
        verb: "practice",
        object: "English",
        descriptors: "",
        questions: "",
        time: "every day",
        purpose: "",
        bridge: ""
    },

    3: {
        subject: "She",
        aux: "",
        frq: "always",
        verb: "studies",
        object: "new vocabulary",
        descriptors: "",
        questions: "",
        time: "in the morning",
        purpose: "to improve her English",
        bridge: "because"
    }

};


/* Current active sentence */

let currentSentence = { ...presets[1] };


/* Module labels */

const moduleLabels = {

    subject: "Subject",
    aux: "Helper",
    frq: "Frequency",
    verb: "Verb",
    object: "Object",
    descriptors: "Descriptors",
    questions: "Questions",
    time: "Time",
    purpose: "Purpose",
    bridge: "Connector"

};


/* Module colors */

const moduleColors = {

    subject: "subject",
    aux: "aux",
    frq: "frq",
    verb: "verb",
    object: "object",
    descriptors: "descriptors",
    questions: "questions",
    time: "time",
    purpose: "purpose",
    bridge: "bridge"

};


/* =========================================
   RENDER SENTENCE BLOCKS
========================================= */

function renderSentenceBlocks() {

    const container = document.getElementById(
        "sentenceBlocksContainer"
    );

    if (!container) return;

    container.innerHTML = "";

    Object.keys(currentSentence).forEach((key) => {

        const value = currentSentence[key];

        if (value && value.trim() !== "") {

            const block = document.createElement("button");

            block.className =
                `sentence-block ${moduleColors[key]} fade-in`;

            block.innerHTML =
                `<span>${moduleLabels[key]}:</span> ${value}`;

            block.addEventListener("click", () => {

                editModuleValue(key);

            });

            container.appendChild(block);

        }

    });

    updateAssembledSentence();

}


/* =========================================
   EDIT MODULE VALUE
========================================= */

function editModuleValue(module) {

    const currentValue = currentSentence[module];

    const newValue = prompt(
        `Edit ${moduleLabels[module]}:`,
        currentValue
    );

    if (newValue !== null) {

        currentSentence[module] = newValue.trim();

        renderSentenceBlocks();

    }

}


/* =========================================
   ASSEMBLE SENTENCE
========================================= */

function updateAssembledSentence() {

    const output =
        document.getElementById("assembledSentence");

    if (!output) return;

    let words = [];

    /*
        Question structure
    */

    if (currentSentence.questions) {
        words.push(currentSentence.questions);
    }

    if (currentSentence.aux) {
        words.push(currentSentence.aux);
    }

    if (currentSentence.subject) {
        words.push(currentSentence.subject);
    }

    if (currentSentence.frq) {
        words.push(currentSentence.frq);
    }

    if (currentSentence.verb) {
        words.push(currentSentence.verb);
    }

    if (currentSentence.descriptors) {
        words.push(currentSentence.descriptors);
    }

    if (currentSentence.object) {
        words.push(currentSentence.object);
    }

    if (currentSentence.time) {
        words.push(currentSentence.time);
    }

    if (currentSentence.purpose) {
        words.push(currentSentence.purpose);
    }

    if (currentSentence.bridge) {
        words.push(currentSentence.bridge);
    }

    let sentence = words.join(" ");

    if (sentence.length > 0) {

        sentence =
            sentence.charAt(0).toUpperCase() +
            sentence.slice(1);

        if (!sentence.endsWith(".") &&
            !sentence.endsWith("?") &&
            !sentence.endsWith("!")) {

            sentence += ".";

        }

    } else {

        sentence = "...";

    }

    output.textContent = `"${sentence}"`;

}


/* =========================================
   LOAD PRESET
========================================= */

function loadPreset(presetNumber) {

    currentSentence = {
        ...presets[presetNumber]
    };

    renderSentenceBlocks();

}


/* =========================================
   TOGGLE MODULE
========================================= */

function toggleModule(module) {

    const button =
        document.getElementById(`btn-${module}`);

    if (!button) return;

    button.classList.toggle("module-active");

    /*
        If the module doesn't have content,
        give it a default example
    */

    if (!currentSentence[module]) {

        const examples = {

            subject: "I",

            aux: "can",

            frq: "usually",

            verb: "learn",

            object: "English",

            descriptors: "quickly",

            questions: "Why",

            time: "today",

            purpose: "to communicate better",

            bridge: "because"

        };

        currentSentence[module] = examples[module];

    } else {

        currentSentence[module] = "";

    }

    renderSentenceBlocks();

}


/* =========================================
   RESET BUILDER
========================================= */

function resetBuilder() {

    currentSentence = {};

    document
        .querySelectorAll(".module-active")
        .forEach((button) => {

            button.classList.remove("module-active");

        });

    renderSentenceBlocks();

}


/* =========================================
   TEXT TO SPEECH
========================================= */

function speakSentence() {

    const output =
        document.getElementById("assembledSentence");

    if (!output) return;

    let text = output.textContent;

    text = text.replace(/"/g, "");

    if (!("speechSynthesis" in window)) {

        alert(
            "Sorry, your browser does not support speech synthesis."
        );

        return;

    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);

}


/* =========================================
   BOARD GAME MODAL
========================================= */

function openBoardGameModal() {

    const modal =
        document.getElementById("boardGameModal");

    if (modal) {

        modal.classList.remove("hidden");

    }

}


function closeBoardGameModal() {

    const modal =
        document.getElementById("boardGameModal");

    if (modal) {

        modal.classList.add("hidden");

    }

}


/* =========================================
   SHOPPING CART
========================================= */

let cart = [];


/*
    Initial demo product
*/

cart.push({
    name: "The English Master Board Game",
    price: 39.99
});


function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");

    if (cartCount) {

        cartCount.textContent = cart.length;

    }

}


function addToCart(productName, price) {

    cart.push({

        name: productName,

        price: price

    });

    updateCartCount();

    closeBoardGameModal();

    alert(
        `${productName} was added to your cart!`
    );

}


function toggleCartModal() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty.");

        return;

    }

    let cartItems = cart
        .map((item, index) => {

            return `${index + 1}. ${item.name} - $${item.price}`;

        })
        .join("\n");

    const total = cart.reduce(
        (sum, item) => sum + item.price,
        0
    );

    alert(
        `YOUR SHOPPING CART\n\n${cartItems}\n\nTotal: $${total.toFixed(2)}`
    );

}


/* =========================================
   DOWNLOAD ALERT
========================================= */

function downloadAlert(resourceName) {

    alert(
        `The ${resourceName} download will be available soon!`
    );

}


/* =========================================
   NEWSLETTER
========================================= */

function handleSubscribe(event) {

    event.preventDefault();

    const email =
        document.getElementById("newsletterEmail");

    const feedback =
        document.getElementById("subscribeFeedback");

    if (!email || !feedback) return;

    if (email.value.trim() === "") {

        return;

    }

    feedback.classList.remove("hidden");

    email.value = "";

}


/* =========================================
   CLOSE MODALS WITH ESCAPE
========================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        const modals = [
            "boardGameModal",
            "searchModal",
            "communityModal"
        ];

        modals.forEach((modalId) => {

            const modal =
                document.getElementById(modalId);

            if (modal) {

                modal.classList.add("hidden");

            }

        });

    }

});


/* =========================================
   CLOSE MOBILE MENU WHEN CLICKING LINK
========================================= */

document
    .querySelectorAll("#mobileMenu a")
    .forEach((link) => {

        link.addEventListener("click", () => {

            mobileMenu.classList.add("hidden");

            const icon =
                menuToggleBtn.querySelector("i");

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        });

    });


/* =========================================
   INITIALIZE PAGE
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderSentenceBlocks();

        updateCartCount();

    }
);