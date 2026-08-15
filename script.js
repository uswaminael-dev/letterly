/* =========================================
   LETTERLY
   Main JavaScript
========================================= */


/* =========================================
   DOM ELEMENTS
========================================= */

const letterTitle = document.getElementById("letterTitle");
const recipient = document.getElementById("recipient");
const sender = document.getElementById("sender");
const letterType = document.getElementById("letterType");
const subject = document.getElementById("subject");
const letterEditor = document.getElementById("letterEditor");

const previewType = document.getElementById("previewType");
const previewRecipient = document.getElementById("previewRecipient");
const previewSender = document.getElementById("previewSender");
const previewSubject = document.getElementById("previewSubject");
const previewMessage = document.getElementById("previewMessage");
const previewDate = document.getElementById("previewDate");

const wordCount = document.getElementById("wordCount");
const characterCount = document.getElementById("characterCount");
const readingTime = document.getElementById("readingTime");

const saveStatus = document.getElementById("saveStatus");

const savedLetters = document.getElementById("savedLetters");
const searchLetters = document.getElementById("searchLetters");

const templatesGrid = document.getElementById("templatesGrid");

const themeToggle = document.getElementById("themeToggle");

const letterPaper = document.getElementById("letterPaper");

const toast = document.getElementById("toast");

const deleteModal = document.getElementById("deleteModal");
const cancelDelete = document.getElementById("cancelDelete");
const confirmDelete = document.getElementById("confirmDelete");


/* =========================================
   APPLICATION STATE
========================================= */

let currentLetterId = null;
let letterToDelete = null;

let undoStack = [];
let redoStack = [];

let saveTimer = null;
let toastTimer = null;


/* =========================================
   TEMPLATES
========================================= */

const templates = [

    {
        id: "friendly",
        icon: "✉",
        title: "A Friendly Note",
        type: "Friendly",
        description: "A warm and casual letter for someone you know.",
        subject: "Just wanted to write",
        content:
            "Dear [Name],<br><br>" +
            "I hope you're doing well. I wanted to take a little time to write to you and let you know that I've been thinking of you.<br><br>" +
            "Sometimes a simple letter is a nice way to slow down and say the things we don't always say.<br><br>" +
            "Take care and keep smiling."
    },

    {
        id: "thank-you",
        icon: "☀",
        title: "Thank You",
        type: "Thank You",
        description: "A thoughtful way to express your gratitude.",
        subject: "Thank you",
        content:
            "Dear [Name],<br><br>" +
            "I wanted to take a moment to say thank you.<br><br>" +
            "Your kindness and support mean more than I can easily put into words. I truly appreciate everything you've done.<br><br>" +
            "Thank you for being wonderful."
    },

    {
        id: "birthday",
        icon: "✦",
        title: "Birthday Wishes",
        type: "Birthday",
        description: "A thoughtful birthday message.",
        subject: "Happy Birthday!",
        content:
            "Dear [Name],<br><br>" +
            "Wishing you a very happy birthday and a beautiful year ahead.<br><br>" +
            "May this new chapter bring you plenty of reasons to smile, new memories to treasure, and wonderful moments to look forward to.<br><br>" +
            "Have a wonderful day!"
    },

    {
        id: "appreciation",
        icon: "❋",
        title: "Appreciation",
        type: "Appreciation",
        description: "Tell someone that their efforts matter.",
        subject: "A little appreciation",
        content:
            "Dear [Name],<br><br>" +
            "I just wanted to remind you that your efforts are noticed and appreciated.<br><br>" +
            "The little things you do can have a much bigger impact than you realize.<br><br>" +
            "Thank you for being you."
    },

    {
        id: "formal",
        icon: "▤",
        title: "Formal Letter",
        type: "Formal",
        description: "A clean and professional letter.",
        subject: "Regarding your recent communication",
        content:
            "Dear [Name],<br><br>" +
            "I am writing regarding the matter discussed recently.<br><br>" +
            "I would like to express my appreciation for your time and consideration. Please feel free to contact me if you require any additional information.<br><br>" +
            "I look forward to hearing from you."
    }

];


/* =========================================
   INITIALIZATION
========================================= */

function initialize() {

    setDate();

    renderTemplates();

    renderSavedLetters();

    loadThemePreference();

    updatePreview();

    setupEventListeners();

}


/* =========================================
   DATE
========================================= */

function setDate() {

    const date = new Date();

    previewDate.textContent =
        date.toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric"
        });

}


/* =========================================
   EVENT LISTENERS
========================================= */

function setupEventListeners() {

    /* Editor fields */

    [
        letterTitle,
        recipient,
        sender,
        letterType,
        subject
    ].forEach(element => {

        element.addEventListener("input", handleEditorChange);

        element.addEventListener("change", handleEditorChange);

    });


    letterEditor.addEventListener(
        "input",
        handleEditorChange
    );


    /* Save */

    document
        .getElementById("saveBtn")
        .addEventListener("click", saveCurrentLetter);


    /* New */

    document
        .getElementById("newLetterBtn")
        .addEventListener("click", createNewLetter);


    /* Print */

    document
        .getElementById("printBtn")
        .addEventListener("click", () => {

            window.print();

        });


    /* Undo / redo */

    document
        .getElementById("undoBtn")
        .addEventListener("click", undo);

    document
        .getElementById("redoBtn")
        .addEventListener("click", redo);


    /* Search */

    searchLetters.addEventListener(
        "input",
        renderSavedLetters
    );


    /* Theme */

    document
        .querySelectorAll(".theme-dot")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => changePaperTheme(button.dataset.theme)
            );

        });


    /* Dark mode */

    themeToggle.addEventListener(
        "click",
        toggleDarkMode
    );


    /* Navigation */

    document
        .querySelectorAll(".nav-button")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => switchSection(button.dataset.section)
            );

        });


    /* Toolbar */

    document
        .querySelectorAll(
            ".editor-toolbar button[data-command]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    document.execCommand(
                        button.dataset.command,
                        false,
                        null
                    );

                    letterEditor.focus();

                    handleEditorChange();

                }
            );

        });


    /* Font family */

    document
        .getElementById("fontFamily")
        .addEventListener("change", function () {

            document.execCommand(
                "fontName",
                false,
                this.value
            );

            letterEditor.focus();

            handleEditorChange();

        });


    /* Font size */

    document
        .getElementById("fontSize")
        .addEventListener("change", function () {

            document.execCommand(
                "fontSize",
                false,
                this.value
            );

            letterEditor.focus();

            handleEditorChange();

        });


    /* Modal */

    cancelDelete.addEventListener(
        "click",
        closeDeleteModal
    );


    confirmDelete.addEventListener(
        "click",
        deleteLetter
    );


    /* Keyboard shortcuts */

    document.addEventListener(
        "keydown",
        handleKeyboardShortcuts
    );

}


/* =========================================
   EDITOR CHANGES
========================================= */

function handleEditorChange() {

    updatePreview();

    updateStatistics();

    saveStatus.textContent = "Unsaved changes";

    clearTimeout(saveTimer);

    saveTimer = setTimeout(() => {

        if (hasEnoughInformationToSave()) {

            saveCurrentLetter(true);

        }

    }, 800);

}


/* =========================================
   PREVIEW
========================================= */

function updatePreview() {

    previewType.textContent =
        `${letterType.value.toUpperCase()} LETTER`;


    previewRecipient.textContent =
        recipient.value.trim() || "Friend";


    previewSender.textContent =
        sender.value.trim() || "Your Name";


    previewSubject.textContent =
        subject.value.trim() || "—";


    if (letterEditor.innerHTML.trim() === "") {

        previewMessage.textContent =
            "Your letter will appear here...";

    } else {

        previewMessage.innerHTML =
            letterEditor.innerHTML;

    }

}


/* =========================================
   STATISTICS
========================================= */

function updateStatistics() {

    const text =
        letterEditor.innerText.trim();


    const characters =
        text.length;


    const words =
        text === ""
            ? 0
            : text.split(/\s+/).length;


    const minutes =
        words === 0
            ? 0
            : Math.max(1, Math.ceil(words / 200));


    wordCount.textContent =
        `${words} words`;


    characterCount.textContent =
        `${characters} characters`;


    readingTime.textContent =
        `${minutes} min read`;

}


/* =========================================
   CREATE NEW LETTER
========================================= */

function createNewLetter() {

    currentLetterId = null;

    letterTitle.value = "";

    recipient.value = "";

    sender.value = "";

    letterType.value = "Friendly";

    subject.value = "";

    letterEditor.innerHTML = "";

    undoStack = [];

    redoStack = [];

    saveStatus.textContent = "New letter";

    updatePreview();

    updateStatistics();

    switchSection("editor");

    showToast("New letter created");

}


/* =========================================
   SAVE
========================================= */

function saveCurrentLetter(isAutoSave = false) {

    if (!hasEnoughInformationToSave()) {

        if (!isAutoSave) {

            showToast(
                "Please add a title and recipient first."
            );

        }

        return;

    }


    saveStatus.textContent = "Saving...";


    const letters =
        getSavedLetters();


    const now =
        new Date().toISOString();


    const letterData = {

        id:
            currentLetterId ||
            generateId(),

        title:
            letterTitle.value.trim(),

        recipient:
            recipient.value.trim(),

        sender:
            sender.value.trim(),

        type:
            letterType.value,

        subject:
            subject.value.trim(),

        message:
            letterEditor.innerHTML,

        theme:
            getCurrentPaperTheme(),

        createdAt:
            currentLetterId
                ? getExistingCreatedDate(letters)
                : now,

        updatedAt:
            now

    };


    const existingIndex =
        letters.findIndex(
            letter => letter.id === letterData.id
        );


    if (existingIndex !== -1) {

        letters[existingIndex] =
            letterData;

    } else {

        letters.unshift(letterData);

    }


    localStorage.setItem(
        "letterly_letters",
        JSON.stringify(letters)
    );


    currentLetterId =
        letterData.id;


    saveStatus.textContent = "Saved";


    renderSavedLetters();


    if (!isAutoSave) {

        showToast("Letter saved");

    }

}


/* =========================================
   CHECK SAVE DATA
========================================= */

function hasEnoughInformationToSave() {

    return (
        letterTitle.value.trim() !== "" &&
        recipient.value.trim() !== ""
    );

}


/* =========================================
   EXISTING CREATED DATE
========================================= */

function getExistingCreatedDate(letters) {

    const existing =
        letters.find(
            letter => letter.id === currentLetterId
        );


    return existing
        ? existing.createdAt
        : new Date().toISOString();

}


/* =========================================
   LOAD SAVED LETTER
========================================= */

function loadLetter(id) {

    const letters =
        getSavedLetters();


    const letter =
        letters.find(
            item => item.id === id
        );


    if (!letter) {

        showToast("Letter could not be found.");

        return;

    }


    currentLetterId =
        letter.id;


    letterTitle.value =
        letter.title;


    recipient.value =
        letter.recipient;


    sender.value =
        letter.sender;


    letterType.value =
        letter.type;


    subject.value =
        letter.subject;


    letterEditor.innerHTML =
        letter.message;


    changePaperTheme(
        letter.theme || "classic"
    );


    saveStatus.textContent =
        "Saved";


    updatePreview();

    updateStatistics();

    switchSection("editor");

}


/* =========================================
   GET SAVED LETTERS
========================================= */

function getSavedLetters() {

    const data =
        localStorage.getItem(
            "letterly_letters"
        );


    if (!data) {

        return [];

    }


    try {

        return JSON.parse(data);

    } catch (error) {

        console.error(
            "Could not load letters:",
            error
        );

        return [];

    }

}


/* =========================================
   RENDER SAVED LETTERS
========================================= */

function renderSavedLetters() {

    const letters =
        getSavedLetters();


    const search =
        searchLetters.value
            .trim()
            .toLowerCase();


    const filtered =
        letters.filter(letter => {

            const searchable =
                `${letter.title}
                 ${letter.recipient}
                 ${letter.type}`.toLowerCase();


            return searchable.includes(search);

        });


    savedLetters.innerHTML = "";


    if (filtered.length === 0) {

        savedLetters.innerHTML = `

            <div class="empty-state">

                <h3>No letters found</h3>

                <p>
                    Your saved letters will appear here.
                </p>

            </div>

        `;

        return;

    }


    filtered.forEach(letter => {

        const card =
            document.createElement("article");


        card.className =
            "saved-card";


        card.innerHTML = `

            <h3>
                ${escapeHTML(letter.title)}
            </h3>

            <p class="recipient">
                To: ${escapeHTML(letter.recipient)}
            </p>

            <p class="card-meta">
                ${escapeHTML(letter.type)}
                ·
                ${formatDate(letter.updatedAt)}
            </p>

            <div class="card-actions">

                <button
                    class="secondary-button"
                    data-action="open"
                    data-id="${letter.id}"
                >
                    Open
                </button>

                <button
                    class="danger-button"
                    data-action="delete"
                    data-id="${letter.id}"
                >
                    Delete
                </button>

            </div>

        `;


        savedLetters.appendChild(card);

    });


    savedLetters
        .querySelectorAll("[data-action]")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        button.dataset.id;


                    if (
                        button.dataset.action ===
                        "open"
                    ) {

                        loadLetter(id);

                    } else {

                        openDeleteModal(id);

                    }

                }
            );

        });

}


/* =========================================
   DELETE
========================================= */

function openDeleteModal(id) {

    letterToDelete = id;

    deleteModal.classList.add("show");

    deleteModal.setAttribute(
        "aria-hidden",
        "false"
    );

}


function closeDeleteModal() {

    letterToDelete = null;

    deleteModal.classList.remove("show");

    deleteModal.setAttribute(
        "aria-hidden",
        "true"
    );

}


function deleteLetter() {

    if (!letterToDelete) {

        return;

    }


    let letters =
        getSavedLetters();


    letters =
        letters.filter(
            letter =>
                letter.id !== letterToDelete
        );


    localStorage.setItem(
        "letterly_letters",
        JSON.stringify(letters)
    );


    if (
        currentLetterId ===
        letterToDelete
    ) {

        createNewLetter();

    }


    closeDeleteModal();

    renderSavedLetters();

    showToast("Letter deleted");

}


/* =========================================
   TEMPLATES
========================================= */

function renderTemplates() {

    templatesGrid.innerHTML = "";


    templates.forEach(template => {

        const card =
            document.createElement("article");


        card.className =
            "template-card";


        card.innerHTML = `

            <div class="template-icon">
                ${template.icon}
            </div>

            <h3>
                ${template.title}
            </h3>

            <p>
                ${template.description}
            </p>

        `;


        card.addEventListener(
            "click",
            () => loadTemplate(template.id)
        );


        templatesGrid.appendChild(card);

    });

}


function loadTemplate(id) {

    const template =
        templates.find(
            item => item.id === id
        );


    if (!template) {

        return;

    }


    createNewLetter();


    letterTitle.value =
        template.title;


    letterType.value =
        template.type;


    subject.value =
        template.subject;


    letterEditor.innerHTML =
        template.content.replace(
            "[Name]",
            recipient.value.trim() || "Friend"
        );


    updatePreview();

    updateStatistics();

    showToast(
        `${template.title} loaded`
    );


    switchSection("editor");

}


/* =========================================
   THEMES
========================================= */

function changePaperTheme(theme) {

    letterPaper.classList.remove(
        "classic",
        "soft",
        "vintage",
        "midnight"
    );


    letterPaper.classList.add(theme);


    document
        .querySelectorAll(".theme-dot")
        .forEach(dot => {

            dot.classList.toggle(
                "active",
                dot.dataset.theme === theme
            );

        });

}


function getCurrentPaperTheme() {

    return (
        letterPaper.classList[1] ||
        "classic"
    );

}


/* =========================================
   DARK MODE
========================================= */

function toggleDarkMode() {

    document.body.classList.toggle("dark");


    const dark =
        document.body.classList.contains("dark");


    localStorage.setItem(
        "letterly_dark_mode",
        dark
    );

}


function loadThemePreference() {

    const dark =
        localStorage.getItem(
            "letterly_dark_mode"
        ) === "true";


    if (dark) {

        document.body.classList.add("dark");

    }

}


/* =========================================
   NAVIGATION
========================================= */

function switchSection(section) {

    document
        .querySelectorAll(".app-section")
        .forEach(element => {

            element.classList.remove(
                "active-section"
            );

        });


    document
        .querySelectorAll(".nav-button")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.section === section
            );

        });


    const target =
        document.getElementById(
            `${section}Section`
        );


    if (target) {

        target.classList.add(
            "active-section"
        );

    }


    if (section === "letters") {

        renderSavedLetters();

    }

}


/* =========================================
   UNDO / REDO
========================================= */

function saveEditorState() {

    undoStack.push(
        letterEditor.innerHTML
    );


    if (undoStack.length > 30) {

        undoStack.shift();

    }


    redoStack = [];

}


function undo() {

    if (undoStack.length === 0) {

        return;

    }


    redoStack.push(
        letterEditor.innerHTML
    );


    letterEditor.innerHTML =
        undoStack.pop();


    updatePreview();

    updateStatistics();

}


function redo() {

    if (redoStack.length === 0) {

        return;

    }


    undoStack.push(
        letterEditor.innerHTML
    );


    letterEditor.innerHTML =
        redoStack.pop();


    updatePreview();

    updateStatistics();

}


/* =========================================
   KEYBOARD SHORTCUTS
========================================= */

function handleKeyboardShortcuts(event) {

    if (!event.ctrlKey && !event.metaKey) {

        return;

    }


    const key =
        event.key.toLowerCase();


    if (key === "s") {

        event.preventDefault();

        saveCurrentLetter();

    }


    if (key === "n") {

        event.preventDefault();

        createNewLetter();

    }


    if (key === "p") {

        event.preventDefault();

        window.print();

    }


    if (key === "z" && !event.shiftKey) {

        event.preventDefault();

        undo();

    }


    if (
        key === "y" ||
        (key === "z" && event.shiftKey)
    ) {

        event.preventDefault();

        redo();

    }

}


/* =========================================
   TOAST
========================================= */

function showToast(message) {

    clearTimeout(toastTimer);


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2500);

}


/* =========================================
   UTILITIES
========================================= */

function generateId() {

    return (
        Date.now().toString(36) +
        Math.random()
            .toString(36)
            .substring(2, 8)
    );

}


function formatDate(dateString) {

    const date =
        new Date(dateString);


    return date.toLocaleDateString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );

}


function escapeHTML(value) {

    const div =
        document.createElement("div");


    div.textContent =
        value;


    return div.innerHTML;

}


/* =========================================
   INITIALIZE
========================================= */

initialize();