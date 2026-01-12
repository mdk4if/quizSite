# Quiz App (HTML, CSS, JavaScript)

A simple, responsive Quiz Application built using HTML, CSS, and Vanilla JavaScript.
Users can navigate between questions, select answers, view their score, and restart the quiz.

## Preview

The app includes:

* Question card
* Multiple choice options
* Previous and Next navigation
* Score display
* Restart quiz button

## Features

* Dynamic questions loaded from JavaScript
* Multiple choice answer selection
* Selected option stays highlighted
* Previous and Next navigation
* Final score display
* Restart quiz functionality
* Responsive modern UI
* Smooth hover and button animations

## Built With

* HTML5
* CSS3 (Flexbox and modern UI styling)
* JavaScript (DOM manipulation and logic)

## Project Structure

```
quiz-app/
│
├── index.html      # Structure of the quiz
├── style.css       # UI design and layout
└── script.js       # Quiz logic, questions, and interactivity
```

The HTML file contains the layout including the question area, options, navigation buttons, and result section.
The CSS file handles the dark theme styling, hover effects, selected states, and responsiveness.
The JavaScript file manages question data, user selections, navigation, and score calculation.

## How It Works

1. Questions are stored as an array of objects in `script.js`.
2. JavaScript dynamically updates:

   * Question text
   * Options
   * Selected answer
3. Users can:

   * Move forward and backward between questions
   * See their final score
   * Restart the quiz

## Example Question Object (script.js)

```js
{
  question: "What does HTML stand for?",
  options: [
    "Hyper Text Markup Language",
    "High Text Machine Language",
    "Hyper Tool Markup Language",
    "Hyperlinks and Text Markup Language"
  ],
  answer: "Hyper Text Markup Language"
}
```

## How To Run Locally

1. Download or clone the project
2. Open the project folder
3. Open `index.html` in your browser
4. The quiz runs without any server

## Future Improvements

* Add progress bar
* Add timer for each question
* Save high score using LocalStorage
* Add difficulty levels
* Improve mobile layout
* Add question categories

## Author

Built by ghost 0
Learning web development and building projects step by step.

---

If you want, I can also help you customize this for:

* GitHub portfolio
* Beginner-friendly version
* Recruiter-friendly version
* Project submission version
