# 🎯 React Quiz App

A fully functional **Quiz Application** built with React and React Router.  
Users can customize quiz settings, answer timed multiple-choice questions, see their results, and track high scores (saved in **localStorage**).

---

## 🚀 Features
- ✅ Choose number of questions & difficulty before starting  
- ✅ Questions loaded dynamically from **Open Trivia API** + local backup (`questions.json`)  
- ✅ Multiple-choice questions with shuffled options  
- ✅ **30-second timer** per question  
- ✅ Score calculation with review of answers  
- ✅ Persistent **High Scores** stored in `localStorage`  
- ✅ Clean and responsive UI  

---

## 🛠️ Tech Stack
- **React.js** (Frontend framework)  
- **React Router** (Navigation between screens)  
- **JavaScript (ES6+)**  
- **CSS** (Custom styling with utility classes)  


## 🌐 API Integration
This project integrates with the **Open Trivia Database API**:

```http
https://opentdb.com/api.php?amount={NUM_QUESTIONS}&difficulty={DIFFICULTY}&type=multiple

---

## 📂 Folder Structure
quiz-app/
│
│
│── src/
│ ├── components/
│ │ ├── StartScreen.jsx # Start menu with quiz setup
│ │ ├── Quiz.jsx # Quiz logic, timer, answer selection
│ │ ├── Results.jsx # Results page with review
│ │ └── HighScores.jsx # High scores display & reset
│ │
│ ├── data/
│ │ └── questions.json # Local fallback question bank
│ │
│ ├── App.jsx # App routes and state management
│ ├── index.js # React entry point
│ └── styles.css # Global styles
│
└── package.json


🎮 How to Play
Start on the Welcome Screen
Select number of questions (1–20)
Select difficulty (Easy / Medium / Hard)
Click Start Quiz
During the quiz:
Each question has 30 seconds
Select an option (cannot skip unanswered)
Navigate with Previous / Next buttons
After finishing:
View your score and correct answers
Save score automatically to High Scores
High Scores:
Accessible from the High Scores Page
Can reset all saved scores





