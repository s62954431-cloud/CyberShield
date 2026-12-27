/* =========================================
   CYBERGUARD - COMPLETE MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. LANGUAGE SYSTEM
========================================= */

let websiteLanguage =
    localStorage.getItem("selectedLanguage") || "en";

function setLanguageCookie(language) {
    const value = language === "en" ? "/en/en" : "/en/" + language;

    document.cookie = "googtrans=" + value + ";path=/";
    document.cookie = "googtrans=" + value + ";path=/;SameSite=Lax";

    localStorage.setItem("selectedLanguage", language);
}

function changeLanguage() {
    const selector = document.getElementById("language");

    if (!selector) return;

    const language = selector.value;

    setLanguageCookie(language);
    websiteLanguage = language;

    location.reload();
}

function googleTranslateElementInit() {
    new google.translate.TranslateElement(
        {
            pageLanguage: "en",
            includedLanguages: "en,kn,hi",
            autoDisplay: false
        },
        "google_translate_element"
    );
}


/* =========================================
   2. LANGUAGE INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const savedLanguage =
        localStorage.getItem("selectedLanguage") || "en";

    websiteLanguage = savedLanguage;

    const selector = document.getElementById("language");

    if (selector) {
        selector.value = savedLanguage;
        selector.onchange = changeLanguage;
    }

    if (!document.getElementById("google_translate_element")) {
        const translateBox = document.createElement("div");

        translateBox.id = "google_translate_element";
        translateBox.style.display = "none";

        document.body.appendChild(translateBox);
    }

    if (!document.getElementById("google-translate-script")) {
        const script = document.createElement("script");

        script.id = "google-translate-script";

        script.src =
            "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

        script.onerror = function () {
            console.log("Translation service could not be loaded.");
        };

        document.body.appendChild(script);
    }

    if (document.getElementById("question")) {
        loadQuestion();
    }
});


/* =========================================
   3. SUSPICIOUS MESSAGE CHECKER
========================================= */

function checkMessage() {

    const messageBox = document.getElementById("message");
    const resultBox = document.getElementById("result");

    if (!messageBox || !resultBox) return;

    const message = messageBox.value.toLowerCase().trim();

    if (message === "") {
        resultBox.innerHTML =
            "<div class='feedback'>Please enter a message first.</div>";
        return;
    }

    const warningWords = [
        "otp",
        "password",
        "upi pin",
        "bank details",
        "click here",
        "won",
        "prize",
        "urgent",
        "verify your account",
        "free gift",
        "registration fee",
        "send money",
        "claim now",
        "account blocked",
        "kyc update",
        "limited offer"
    ];

    const foundWarnings = warningWords.filter(word =>
        message.includes(word)
    );

    if (foundWarnings.length >= 3) {

        resultBox.innerHTML = `
            <div class="feedback">
                <h3>High Risk Warning!</h3>
                <p>This message contains several common scam warning signs.</p>
                <p><b>Warning signs found:</b>
                ${foundWarnings.join(", ")}</p>
                <p>Do not click unknown links or share personal details.
                Verify the message through official sources.</p>
            </div>
        `;

    } else if (foundWarnings.length > 0) {

        resultBox.innerHTML = `
            <div class="feedback">
                <h3>Be Careful!</h3>
                <p>This message contains possible scam warning signs.</p>
                <p><b>Warning signs found:</b>
                ${foundWarnings.join(", ")}</p>
                <p>Check the sender and verify the information before taking action.</p>
            </div>
        `;

    } else {

        resultBox.innerHTML = `
            <div class="feedback">
                <h3>No Common Warning Words Found</h3>
                <p>No common warning words were detected.</p>
                <p>This does not mean the message is safe.
                Always verify the sender and links.</p>
            </div>
        `;
    }
}

function clearMessage() {

    const messageBox = document.getElementById("message");
    const resultBox = document.getElementById("result");

    if (messageBox) messageBox.value = "";
    if (resultBox) resultBox.innerHTML = "";
}


/* =========================================
   4. CYBER SAFETY QUIZ - 20 QUESTIONS
========================================= */

const questions = [

    {
        q: "What should you do if someone asks for your OTP?",
        options: ["Share it", "Never share it", "Post it online", "Send it to friends"],
        answer: 1,
        explanation: "An OTP is private. Never share it with anyone, even someone claiming to be a bank employee."
    },

    {
        q: "What is phishing?",
        options: ["A video game", "A fake attempt to steal information", "A banking service", "A shopping app"],
        answer: 1,
        explanation: "Phishing uses fake messages, emails or websites to steal personal information."
    },

    {
        q: "What should you do with an unknown link?",
        options: ["Click immediately", "Share it", "Avoid clicking it", "Enter your password"],
        answer: 2,
        explanation: "Unknown links may lead to fake websites or harmful downloads."
    },

    {
        q: "What is a strong password?",
        options: ["123456", "Your name", "A combination of letters, numbers and symbols", "Your birth date"],
        answer: 2,
        explanation: "A strong, unique password is harder for criminals to guess."
    },

    {
        q: "What should you do when you receive a suspicious bank call?",
        options: ["Share your PIN", "Follow every instruction", "Disconnect and contact the official bank", "Share your OTP"],
        answer: 2,
        explanation: "Contact your bank using its official number. Never share your PIN or OTP."
    },

    {
        q: "What does a UPI PIN do?",
        options: ["Receives every payment", "Authorises payments from your account", "Increases your balance", "Blocks your phone"],
        answer: 1,
        explanation: "Your UPI PIN authorises payments. Never enter it to receive money."
    },

    {
        q: "A stranger offers you a job but asks for a registration fee. What should you do?",
        options: ["Pay immediately", "Share bank details", "Verify the employer and avoid suspicious payments", "Send your OTP"],
        answer: 2,
        explanation: "Fake job scams often demand fees. Verify the company through its official website."
    },

    {
        q: "What is two-factor authentication?",
        options: ["Using two phones", "An additional security verification step", "Sharing two passwords", "Changing your username"],
        answer: 1,
        explanation: "Two-factor authentication adds another layer of protection to your account."
    },

    {
        q: "What should you do if your social media account is hacked?",
        options: ["Ignore it", "Secure the account and change your password", "Share the password", "Delete all contacts"],
        answer: 1,
        explanation: "Use official account recovery, change your password and enable two-factor authentication."
    },

    {
        q: "Which website is safer for online shopping?",
        options: ["An unknown website with unrealistic discounts", "A verified official shopping website", "A random link", "A website asking for your OTP"],
        answer: 1,
        explanation: "Shop through trusted websites and check the website address carefully."
    },

    {
        q: "What is identity theft?",
        options: ["Losing a notebook", "Misusing another person's personal information", "Forgetting a password", "Changing a profile picture"],
        answer: 1,
        explanation: "Identity theft happens when someone uses another person's personal details without permission."
    },

    {
        q: "What should you do before scanning a QR code?",
        options: ["Scan every code", "Check who provided it and why", "Enter your UPI PIN", "Share your password"],
        answer: 1,
        explanation: "Check the source. A QR code can be used to request a payment or open a harmful link."
    },

    {
        q: "How can you protect your online gaming account?",
        options: ["Share your password", "Use a strong password and avoid suspicious reward links", "Download unknown files", "Give away OTPs"],
        answer: 1,
        explanation: "Use unique passwords and avoid fake free-reward offers."
    },

    {
        q: "Someone sends an urgent message asking for money using a familiar voice. What should you do?",
        options: ["Send money immediately", "Verify by calling the person on their known number", "Share your OTP", "Ignore all safety checks"],
        answer: 1,
        explanation: "AI can imitate voices. Verify urgent money requests through another trusted contact method."
    },

    {
        q: "What should you do when using public Wi-Fi?",
        options: ["Access banking without care", "Share passwords", "Avoid sensitive transactions on unsecured networks", "Turn off all security"],
        answer: 2,
        explanation: "Unsecured public Wi-Fi can expose your information. Avoid sensitive transactions."
    },

    {
        q: "What is a fake customer care scam?",
        options: ["A genuine bank visit", "A fraudster pretending to be customer support", "A software update", "A normal phone setting"],
        answer: 1,
        explanation: "Fraudsters pretend to be support staff to steal information or money."
    },

    {
        q: "What should you do after noticing an unauthorised bank transaction?",
        options: ["Wait for several weeks", "Report it to your bank and call 1930 promptly", "Delete the message", "Share your PIN"],
        answer: 1,
        explanation: "Report financial cyber fraud quickly to your bank and the 1930 helpline."
    },

    {
        q: "Why should you update your phone and apps?",
        options: ["Only to change colours", "To get security fixes and improvements", "To share your data", "To remove passwords"],
        answer: 1,
        explanation: "Updates often fix security weaknesses that criminals may exploit."
    },

    {
        q: "What should you do if a stranger asks for your personal documents online?",
        options: ["Send everything", "Verify why the documents are needed and who is requesting them", "Post them publicly", "Share your banking PIN"],
        answer: 1,
        explanation: "Personal documents can be misused. Share them only with verified organisations when necessary."
    },

    {
        q: "Which is the best way to stay safe online?",
        options: ["Trust every message", "Share passwords with friends", "Think, check and protect", "Click every offer"],
        answer: 2,
        explanation: "Always think before clicking, check the source and protect your personal information."
    }

];


/* =========================================
   5. QUIZ VARIABLES
========================================= */

let currentQuestion = 0;

let selectedAnswer = null;

let userAnswers = Array(20).fill(null);

let submittedAnswers = Array(20).fill(false);


/* =========================================
   6. GRADE SYSTEM
========================================= */

function getGrade(roundScore) {

    if (roundScore === 5) {
        return {
            title: "Excellent! 🌟🏆",
            message: "Perfect! You're a Cyber Star! ✨"
        };
    }

    if (roundScore === 4) {
        return {
            title: "Great! 🎉🥇",
            message: "Amazing work! Keep shining! 🌟"
        };
    }

    if (roundScore === 3) {
        return {
            title: "Good! 👏😊",
            message: "Good effort! Keep learning! 📚"
        };
    }

    if (roundScore === 2) {
        return {
            title: "Average 💪📚",
            message: "You can improve! Keep trying! 💗"
        };
    }

    return {
        title: "Try Again! 💗🔄",
        message: "Don't give up! Learn from your mistakes! ❤️"
    };
}


/* =========================================
   7. LOAD QUESTION
========================================= */

function loadQuestion() {

    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const feedback = document.getElementById("feedback");
    const result = document.getElementById("result");

    if (!questionElement || !optionsElement) return;

    selectedAnswer = userAnswers[currentQuestion];

    const round = Math.floor(currentQuestion / 5) + 1;

    const levelTitle = document.getElementById("levelTitle");
    const progressText = document.getElementById("progressText");
    const progress = document.getElementById("progress");

    if (levelTitle) {
        levelTitle.textContent = "Round " + round;
    }

    if (progressText) {
        progressText.textContent =
            "Question " + (currentQuestion + 1) + " of 20";
    }

    if (progress) {
        progress.style.width =
            ((currentQuestion + 1) / 20 * 100) + "%";
    }

    questionElement.textContent =
        (currentQuestion + 1) + ". " + questions[currentQuestion].q;

    optionsElement.innerHTML = "";

    questions[currentQuestion].options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "quiz-option";
        button.type = "button";

        if (selectedAnswer === index) {
            button.style.borderColor = "#1769aa";
        }

        if (submittedAnswers[currentQuestion]) {

            button.disabled = true;

            if (index === questions[currentQuestion].answer) {
                button.classList.add("correct");
            }

            if (
                index === userAnswers[currentQuestion] &&
                index !== questions[currentQuestion].answer
            ) {
                button.classList.add("wrong");
            }
        }

        button.onclick = function () {
            selectAnswer(index);
        };

        optionsElement.appendChild(button);
    });

    if (feedback) {
        feedback.style.display = "none";
        feedback.innerHTML = "";
    }

    if (submittedAnswers[currentQuestion]) {
        showFeedback();
    }

    const submitBtn = document.getElementById("submitBtn");
    const previousBtn = document.getElementById("previousBtn");
    const nextBtn = document.getElementById("nextBtn");
    const levelBtn = document.getElementById("levelBtn");

    if (submitBtn) {
        submitBtn.disabled = submittedAnswers[currentQuestion];
        submitBtn.style.display = "inline-block";
    }

    if (previousBtn) {
        previousBtn.disabled = currentQuestion === 0;
        previousBtn.style.display = "inline-block";
    }

    if (nextBtn) {
        nextBtn.style.display =
            currentQuestion % 5 === 4 ? "none" : "inline-block";
    }

    if (levelBtn) {
        levelBtn.style.display = "none";
    }

    if (result) {
        result.style.display = "none";
    }
}


/* =========================================
   8. SELECT ANSWER
========================================= */

function selectAnswer(index) {

    if (submittedAnswers[currentQuestion]) return;

    selectedAnswer = index;
    userAnswers[currentQuestion] = index;

    loadQuestion();
}


/* =========================================
   9. SUBMIT ANSWER
========================================= */

function submitAnswer() {

    if (selectedAnswer === null) {
        alert("Please select an answer first.");
        return;
    }

    if (submittedAnswers[currentQuestion]) return;

    submittedAnswers[currentQuestion] = true;

    showFeedback();

    const submitBtn = document.getElementById("submitBtn");

    if (submitBtn) {
        submitBtn.disabled = true;
    }

    if (currentQuestion % 5 === 4) {

        const nextBtn = document.getElementById("nextBtn");

        if (nextBtn) {
            nextBtn.style.display = "none";
        }

        showRoundResult();

    } else {

        const nextBtn = document.getElementById("nextBtn");

        if (nextBtn) {
            nextBtn.style.display = "inline-block";
        }
    }
}


/* =========================================
   10. ANSWER EXPLANATION
========================================= */

function showFeedback() {

    const feedback = document.getElementById("feedback");

    if (!feedback) return;

    const correctAnswer = questions[currentQuestion].answer;
    const chosenAnswer = userAnswers[currentQuestion];

    feedback.style.display = "block";

    if (chosenAnswer === correctAnswer) {

        feedback.innerHTML = `
            <h3>✅ Correct! Well done!</h3>
            <p>${questions[currentQuestion].explanation}</p>
        `;

    } else {

        feedback.innerHTML = `
            <h3>❌ Incorrect! Learn from this!</h3>

            <p><b>Your answer:</b>
            ${questions[currentQuestion].options[chosenAnswer]}</p>

            <p><b>Correct answer:</b>
            ${questions[currentQuestion].options[correctAnswer]}</p>

            <p><b>Explanation:</b>
            ${questions[currentQuestion].explanation}</p>
        `;
    }
}


/* =========================================
   11. NEXT QUESTION
========================================= */

function nextQuestion() {

    if (!submittedAnswers[currentQuestion]) {
        alert("Please submit your answer first.");
        return;
    }

    if (currentQuestion < 19) {
        currentQuestion++;
        loadQuestion();
    }
}


/* =========================================
   12. PREVIOUS QUESTION
========================================= */

function previousQuestion() {

    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}


/* =========================================
   13. SHOW ROUND RESULT
========================================= */

function showRoundResult() {

    const result = document.getElementById("result");

    if (!result) return;

    const roundNumber = Math.floor(currentQuestion / 5) + 1;

    const firstQuestion = (roundNumber - 1) * 5;
    const lastQuestion = firstQuestion + 5;

    let roundScore = 0;

    for (let i = firstQuestion; i < lastQuestion; i++) {

        if (userAnswers[i] === questions[i].answer) {
            roundScore++;
        }
    }

    const wrongAnswers = 5 - roundScore;

    const grade = getGrade(roundScore);

    const isLastRound = roundNumber === 4;

    result.style.display = "block";

    result.innerHTML = `

        <h2>🎊 Round ${roundNumber} Completed! 🎊</h2>

        <h1>${roundScore} / 5</h1>

        <h3>✅ Correct Answers: ${roundScore}</h3>

        <h3>❌ Wrong Answers: ${wrongAnswers}</h3>

        <h2>${grade.title}</h2>

        <p>${grade.message}</p>

        ${
            isLastRound
            ? `
                <h2>🏆 All Four Rounds Completed! 🏆</h2>

                <p>You have completed all 20 Cyber Safety questions.</p>

                <p>Keep practising and stay safe online!</p>

                <button onclick="restartQuiz()">🔄 Play Again</button>

                <a href="index.html" class="start-btn">🏠 Home</a>
            `
            : `
               <button onclick="nextLevel()">Next Round ➡️</button>
            `
        }

    `;

    const submitBtn = document.getElementById("submitBtn");
    const previousBtn = document.getElementById("previousBtn");
    const nextBtn = document.getElementById("nextBtn");
    const levelBtn = document.getElementById("levelBtn");

    if (submitBtn) submitBtn.style.display = "none";
    if (previousBtn) previousBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    if (levelBtn) levelBtn.style.display = "none";
}


/* =========================================
   14. NEXT ROUND
========================================= */

function nextLevel() {

    if (currentQuestion >= 19) return;

    currentQuestion++;

    loadQuestion();
}


/* =========================================
   15. RESTART QUIZ
========================================= */

function restartQuiz() {

    currentQuestion = 0;

    selectedAnswer = null;

    userAnswers = Array(20).fill(null);

    submittedAnswers = Array(20).fill(false);

    loadQuestion();
}