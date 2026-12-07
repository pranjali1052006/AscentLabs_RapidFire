# Rapid Fire – The Ultimate Quiz Challenge

Rapid Fire is a responsive, browser-based quiz game about general knowledge and technology. Answer each multiple-choice question before its 15-second countdown ends, track your score, and try to beat your personal best.

## Features

- Welcome, timed quiz, and results screens
- 18 shuffled questions, with four choices per question
- 15-second countdown for each question
- Clear green/red answer feedback and automatic question progression
- Live score, correct/incorrect/unanswered totals, and accuracy
- High score saved in the browser with `localStorage`
- Responsive layout for desktop, tablet, and mobile
- Keyboard-friendly buttons and reduced-motion support
- No frameworks or build tools required

## Technologies

- Semantic HTML
- CSS (responsive layout, custom components, and transitions)
- Vanilla JavaScript
- Browser `localStorage`

## Project structure

```text
quiz/
├── index.html   # Page structure and the three game screens
├── style.css    # Theme, layout, responsive rules, and animations
├── script.js    # Question bank, game state, timer, scoring, and high score
└── README.md    # Project documentation
```

## Run locally

1. Open this folder in Visual Studio Code.
2. Open `index.html` in a browser. You can also use the **Live Server** extension and choose **Open with Live Server**.
3. Select **Start the quiz**. No installation or build step is needed.

The Google Fonts used for headings and body text load when an internet connection is available. The project still works offline with system font fallbacks.

## Screenshot or sample output

The welcome screen introduces the challenge and shows the saved best score. During a quiz, the question, four answer buttons, countdown, progress, and live score are visible. The final screen summarizes the score, accuracy, and answer counts.

To capture a screenshot, run the project in a browser and use your operating system's screenshot shortcut.

## Test the features

1. Start a quiz and confirm one question and four answer choices appear.
2. Select a correct answer; it should turn green, increase the score, and move on after about 1.2 seconds.
3. Select a wrong answer in another attempt; the choice should turn red and the correct choice green.
4. Wait for a timer to reach zero; the question should count as unanswered and move on automatically.
5. Complete a quiz and compare the results totals and accuracy with your answers.
6. Restart and confirm the score/timer reset and the questions are shuffled.
7. Finish with a new best score, refresh the page, and verify the best score is still displayed.
8. Use the browser's responsive/device toolbar to check a phone-sized layout.

The timer is set to 15 seconds per question. If you want to test timeout behavior quickly, temporarily change `QUESTION_TIME` near the top of `script.js`, then restore it to `15`.

## Deploy with GitHub Pages

1. Create a GitHub repository and upload `index.html`, `style.css`, `script.js`, and `README.md` to its root.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site; open the URL shown in the Pages settings.

No server-side services are required. The saved best score belongs to the browser and device used to play.

## Future improvements

- Add category selection and difficulty levels
- Add sound effects with an optional mute setting
- Show a review of questions and answers after a game
- Add a leaderboard for multiple players
