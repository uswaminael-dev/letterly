// ------------------------------
// Get HTML Elements
// ------------------------------

const letterType = document.getElementById("letterType");
const recipient = document.getElementById("recipient");
const sender = document.getElementById("sender");
const message = document.getElementById("message");

const previewType = document.getElementById("previewType");
const previewRecipient = document.getElementById("previewRecipient");
const previewSender = document.getElementById("previewSender");
const previewMessage = document.getElementById("previewMessage");
const previewDate = document.getElementById("previewDate");

const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

const clearBtn = document.getElementById("clearBtn");
const printBtn = document.getElementById("printBtn");


// ------------------------------
// Show Current Date
// ------------------------------

const today = new Date();

previewDate.textContent = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
});


// ------------------------------
// Update Preview
// ------------------------------

function updatePreview() {

    // Letter type
    previewType.textContent = letterType.value + " Letter";

    // Recipient
    if (recipient.value.trim() === "") {
        previewRecipient.textContent = "Friend";
    } else {
        previewRecipient.textContent = recipient.value;
    }

    // Sender
    if (sender.value.trim() === "") {
        previewSender.textContent = "Your Name";
    } else {
        previewSender.textContent = sender.value;
    }

    // Message
    if (message.value.trim() === "") {
        previewMessage.textContent =
            "Your letter will appear here...";
    } else {
        previewMessage.textContent = message.value;
    }

    updateCounter();
}


// ------------------------------
// Word & Character Counter
// ------------------------------

function updateCounter() {

    const text = message.value.trim();

    // Count characters
    charCount.textContent =
        `${message.value.length} characters`;

    // Count words
    if (text === "") {
        wordCount.textContent = "0 words";
        return;
    }

    const words = text.split(/\s+/);

    wordCount.textContent =
        `${words.length} words`;
}


// ------------------------------
// Clear Letter
// ------------------------------

clearBtn.addEventListener("click", function () {

    recipient.value = "";
    sender.value = "";
    message.value = "";

    letterType.value = "Friendly";

    updatePreview();

});


// ------------------------------
// Print Letter
// ------------------------------

printBtn.addEventListener("click", function () {

    window.print();

});


// ------------------------------
// Listen for Changes
// ------------------------------

letterType.addEventListener("change", updatePreview);

recipient.addEventListener("input", updatePreview);

sender.addEventListener("input", updatePreview);

message.addEventListener("input", updatePreview);


// ------------------------------
// Initial Preview
// ------------------------------

updatePreview();