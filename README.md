# jQuery Jeopardy

### 🔗 Play it: **[rickrieger.github.io/jquery-jeopardy](https://rickrieger.github.io/jquery-jeopardy/)**

<img src="assets/demo.gif" alt="Playing jQuery Jeopardy: picking a dollar amount, reading the clue and typing an answer" width="600"/>

A Jeopardy game built with **jQuery**, from the **Code Immersives** bootcamp in New York City (**April 2021**). It was forked from the instructor's repo. Each game is a real episode, picked at random from about 50,000 clues in [`questions.js`](questions.js). You pick a square, the board animates away, the clue appears, and you type your answer. Your score and the board are saved in the browser, so a refresh doesn't lose your game. The instructor's original instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

In my words from 2021: *this was a fun project! I had an "ah-ha" moment lying in bed one night when I thought of how I would add animation to mimic the show as it happens on television. A quick Google search led me to available sounds to incorporate and behold, a complete Jeopardy game.* The answers are logged in the browser console, so if you're stuck you can peek with the developer tools (the intro page jokes about it).

I came back to it twice:

- **December 2021:** a layout that works on phones.
- **April 2023:**
  - a home page that asks for your name and whether you want sound
  - a sound on/off switch, remembered in local storage
  - a countdown overlay while the theme song plays
  - Enter to submit an answer
  - styling for the home page

## How it works

**One episode, one board.** `showNum_andScore.js` picks a random episode number and saves it in `localStorage`. `gameBoardBuild_andSound.js` then builds the board from that episode's first round: six categories across the top, and five dollar values down the side.

**Building the board from messy data.** The clue list isn't a tidy grid, so the board can't simply be read off in order. Some clues were never reached on the show. A **Daily Double** is stored at the amount the player **wagered** (`$1,700`) instead of at its square. A few category names are numbers (`1987`). So the board is built in four steps:

1. The round's five usual dollar values are the five most common ones.
2. Each square gets the clue for its category and value.
3. A clue left over in a category is its Daily Double, and it fills that category's empty square.
4. A square that's still empty is greyed out.

Each square remembers its row and column, so a click goes straight to `BOARD[column][row]`.

**Close-enough answers.** Typing "Copernicus" exactly shouldn't be required. [`similarity.js`](similarity.js) scores how close two strings are using **Levenshtein distance**, the number of single-letter edits between them, and an answer that's at least 50% similar counts. The function comes from a Stack Overflow answer, credited in the file.

**Animation with timed steps.** The board fades out, a small box grows to fill the screen, the clue drops in, and everything reverses after you answer. Each step is a `setTimeout` in [`animate_functions.js`](animate_functions.js), timed to follow the one before.

**Saved in the browser.** The episode number, score, sound setting, your name and the squares already played are all kept in `localStorage`, so refreshing the page picks up where you left off. NEW GAME clears them.

## Run it

It's a static site, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch. `questions.js` is about 14 MB, so the game page takes a moment to load the first time.

## Cleanup log

### 2026-12-02

My 2021 README said "occasionally, the game generates empty questions... just hit 'new game'". It turned out to be more than occasionally, so that was the main fix.

**1. Squares with no question froze the game**

*Why:* the board took its categories from the episode's first six clues, and its dollar rows from clues 0, 6, 12, 18 and 24. Each click then searched for a clue with that category and value. That only works when the episode is a perfect 6 × 5 grid. I ran the old logic against **all 828 episodes** in the data. **638** had at least one square with no matching clue, usually the Daily Double or a clue the show never reached. Clicking that square hid the board, then crashed before showing a question, which left an empty screen. Episodes with a number for a category crashed while drawing the board.

The board is now built the way described in [How it works](#how-it-works), and episodes are picked only from the **810** with a full first round. Across those 810 episodes, every square either opens its clue (**24,004**) or is greyed out because the clue was never played on the show (**296**). None freeze. Daily Doubles now say "DAILY DOUBLE!" and play the double sound, which was already in the project but never used.

**2. Double scoring**

*Why:* clicking submit twice, or pressing Enter and then clicking, while the question was closing scored the answer **again**. A right $200 answer added $400. Each question is now scored once.

**3. The insult sounds piled up**

*Why:* after a wrong answer took the score below zero, the insult and sad-trombone sounds were attached with `.on("ended", ...)`. Every such answer added **another** copy, and they kept playing even after the score was back above zero. They're attached with `.one` now, so they play once for that answer.

**4. The board's light-up intro**

*Why:* the intro, where squares light up one at a time, removed used squares with `splice(i, number)`. That removes *number* items instead of one, so the list emptied early and many squares never lit up. It now shuffles the 30 squares and lights each one once. In a browser test, all 30 of 30 lit up.

**5. Links that only worked on the live site**

*Why:* the name form, the "game in progress" redirect and NEW GAME all pointed at the full `https://rickrieger.github.io/jquery-jeopardy/...` address. So running the game anywhere else, such as on my own computer, jumped to the live copy. They're relative links now. NEW GAME also had both `onclick="history.back()"` and a handler that clears the game, and the two raced each other. Only the handler remains.

**6. Small things**

- **End of the board:** Nothing happened after the last clue. Now the result line gives your final score and says to press NEW GAME.
- **Wrong-answer message:** "The correct answer is …" showed the answer in lower case. It now shows it as written.
- **Welcome message:** Opening the game page directly said "Welcome null!", and now it says "Welcome!".
- **Cleanup:** I removed the debugging `console.log`s, except the answer, which the intro jokes about. I also removed a `.vscode` editor setting, and added version tags to the script and stylesheet links so returning visitors get the new code.

I played it in a browser: the name form, picking squares, right and wrong answers (including a double click on submit), the last clue, and NEW GAME. I also checked both pages at 375px and 1280px wide.

**README:** this section replaces my 2021 intro, which sat on top of the instructor's text and changed a few of its words. The instructor's text below is back to the original.

---

## Original assignment (from the instructor)

### jQuery Jeopardy

Welcome to Jeopardy! In this assignment, you'll create an application that asks the user Jeopardy questions and save their score (even when the page is refreshed).

Check out a demo of what this might look like below:

<img src="demo.gif"/>

## Requirements

* A grid of Jeopardy dollar amounts are displayed on the screen
* Upon clicking an dollar amount, a question is displayed
* The user can submit an answer
  * If they are correct, their score is updated
* The user's score should be saved even if the page is refreshed
* jQuery is used throughout the Javascript instead of `document.createElement`, `document.querySelector`, etc.
* Your project is hosted on GitHub pages

## Overview

Included in this assignment is `jeopardy.js`, a file defines a variable "QUESTIONS" which is an array that contains ~50,000 Jeopardy questions. It looks like this:

```javascript
const QUESTIONS = [
  {
    "showNumber": 4680,
    "date": "12/31/04",
    "round": "Jeopardy!",
    "category": "HISTORY",
    "value": "$200",
    "question": "For the last 8 years of his life, Galileo was under house arrest for espousing this man's theory",
    "answer": "Copernicus"
  },
  "..."
```

You'll use this data file to get Jeopardy questions and answers. 

For the base assignment, if the user clicks a $200 question, the app will display a random $200 question from the dataset (and same with the other dollar amounts).

## Steps

#### 1. Create your files

* Start off by creating an `index.html`, `main.js`, and `styles.css`
* In `index.html`, add two `script` tags to import firt `jeopardy.js` followed by `main.js`
* Also add a `link` tag to import `styles.css`
* Finally, add `jquery` to your `index.html`. You can do this by adding the following line to your `<head>`
  * `<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>`


#### 2. Build the layout of dollar amounts

Write code to build the grid of $100, $200, etc. This could be done in `index.html`, but I'd recommend doing this through `main.js` using the jQuery equivalents of `document.createElement` and `.appendChild`.

Also, add some style rules in `styles.css` to make things look reasonable.

#### 3. Get a Jeopardy question

Now, make it so that when one of your $100, $200, etc. buttons are pressed, a random question of that dollar value is displayed. 

To do this, use the global `QUESTIONS` variable defined in `jeopardy.js`. When one of the dollar amounts is clicked, you can filter the questions to only those with the correct dollar amount. Then, choose one of those questions randomly. It's okay that a different question is chosen each time even when you press the same button.

Display this question on the DOM somewhere reasonable.

#### 4. Handling a user guess

At this point, it's time to handle a guess from the user. We'll need to add a text input and a submit button to the page. This is where the user will enter their guess. Do this in the HTML (or the JS if you like).

Now, in the JS, add a click listener to the submit button. When the submit button is pressed, identify whether the user entered guess matches the correct answer. To know this, you'll probably need to have stored the selected question in a global variable somewhere.

If the user is incorrect, display a message telling them so along with the correct answer.

If the user is correct, dispaly a congradulatory message!

#### 5. Keeping score

In this step we'll add a score indicator.

First, create a place to put the score in the HTML.

Now, anytime a user gets a quetion right, add the score of that question (i.e.: $200) to the user's total score. One challenge here will be converting the string `"$200"` to the number `200`.

Additionally, use the brower's local storage to save this score each time you update it.

Finally, add code so that when the page loads, the browser checks local storage to see if a saved score exists. If one does, that saved score is displayed instead of a default $0.

## Stretch goals

* Make a square become grey and unclickable after being chosen.

* Instead getting a random question everytime a button is pressed, populate the game with the questions from a single past Jeopardy game. To do this, randomly choose a valid 'show number' (see `jeopardy.js` data) and use all the questions with that show number. As part of this, display a category (found in the data) over each column of $ amounts.

* Expanding on the previous two stretch goals, make the game fully refreshable. Grayed out squares should stay grayed out on refresh and the same questions and categories that were chosen for the game should persist on refresh as well. You'll probably want to add a reset button as part of these changes.

