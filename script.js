// array of questions, multiple choice options, and index position of correct answer for the quiz
const quizData = [
    {
        question: "Which of the following is an antagonist in Star Wars Episode IV - A New Hope?",
        options: ["Luke Skywalker", "Darth Vader", "Han Solo", "Wedge Antilles"],
        answer: "Darth Vader"
    },
    {
        question: "What is the name of Han Solo's ship?",
        options: ["Millennium Falcon", "Razor Crest", "The Ghost", "Home One"],
        answer: "Millennium Falcon"
    },
    {
        question: "What Color is Mace Windu's Lightsaber?",
        options: ["Yellow", "Green", "Blue", "Purple"],
        answer: "Purple"
    },
    {
        question: "Who Built C-3P0?",
        options: ["Qui-Gon Jinn", "Jan Dodonna", "Anakin Skywalker", "Chewbacca"],
        answer: "Anakin Skywalker"
    },
    {
        question: "Which character introduced in the sequel trilogy is a descendant of Anakin Skywalker?",
        options: ["Kylo Ren", "Rey", "Poe Dameron", "Maz Kanata"],
        answer: "Kylo Ren"
    },
]

// variables to track current question index and user score
let currentQuest = 0;
let score = 0;

// link to html elements for displaying quiz questions and options via DOM functions 
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");
const quizContainer = document.getElementById("quiz-container");
const questionElement = document.getElementById("quest");
const optionsElement = document.getElementById("opts"); 
const scoreContainer = document.getElementById("score-container");
const scoreElement = document.getElementById("score");


function loadQuestion() {
    // displays text in console to confirm function is running.  added for debugging purposes.
    console.log("Question Loaded")
    // dispaly a question and its options in the question div
    const currentQuizData = quizData[currentQuest];

    if (currentQuest === quizData.length) {
        // display final score and a button to restart the quiz
        quizContainer.classList.add("hidden");
        scoreContainer.classList.remove("hidden");
        scoreElement.innerText = `You scored ${score} out of ${quizData.length}!`
        restartButton.addEventListener("click", () => {
            // resets the quiz to the first question
            currentQuest = 0;
            score = 0;
            quizContainer.classList.remove("hidden");
            scoreContainer.classList.add("hidden");
            loadQuestion();
        });
        return; // exit the function to prevent further execution
    }
    questionElement.innerText = currentQuizData.question;

    optionsElement.innerHTML = "";
    currentQuizData.options.forEach(option => {
        const optionButton = document.createElement("button");
        optionButton.setAttribute("id", "opt-button")
        optionButton.textContent = option;
        optionsElement.appendChild(optionButton);
        optionButton.addEventListener("click", chooseAnswer);
    });

    // disable the next button
    nextButton.disabled = true;

    // increment current question index to load next question when function is called again

}

nextButton.addEventListener("click", loadQuestion);


function chooseAnswer(e) {
    const optionButtons = document.querySelectorAll("#opt-button");
    optionButtons.forEach(button => {
        button.disabled = true;
    });
    const selectedButton = e.target;
    const qAnswer = quizData[currentQuest].answer;
    // displays the text of the selected button in the console for debugging purposes
    console.log("You selected " + selectedButton.textContent);
    // displays the index of the correct answer in the console for debugging purposes
    console.log("The answer is " + qAnswer);

    // check if user's selection is correct and update score if it is. also changes button to green if correct, red if incorrect.
    if (selectedButton.textContent === qAnswer) {
        score++;
        selectedButton.style.backgroundColor = "green";
    } 
    else {
        selectedButton.style.backgroundColor = "red";
    }

    // increment the current question index to load the next question
    currentQuest++;

    // enable the next button
    nextButton.disabled = false;
}
