// Below function uses an array 0-29 (for the number of squares in the game)
// each iteration a random number (index) is chosen to change the bg color of a div,
// then that number is discarded.  The "setTimeout" window method allows the user to
// call a function after a specified number (in milliseconds).

function randomDivColorChange() {
  // Light up each of the 30 squares once, in random order, 20ms apart.
  // Shuffle a copy of the index list, then step through it. (Before,
  // splice(i, number) removed "number" items instead of one, so the list
  // emptied early and many squares never lit up.)
  const order = [...DIV_index_Numbers_Array];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.forEach((number, step) => {
    setTimeout(function () {
      $(jeopardySquaresArray[number]).css("background-color", "white");
    }, 20 * step);
  });
}

// Function that returns a random index # from an array passed in.
const random = function (arr) {
  return arr[Math.floor(Math.random() * arr.length)];
};

function updateScoreCorrect() {
  // Plays sound when correct answer is given
  $("#right-answer-sound")[0].play();

  // Gets rid of any non-alphanumeric characters (regex or regular expression?)
  dollars = dollars.replace(/[\W_]+/g, "");
  score = parseInt(score) + parseInt(dollars);
  if (score < 0) {
    $(".score").css("color", "red");
  } else {
    $(".score").css("color", "rgb(223, 223, 0)");
  }

  score = score.toString();
  $("#score-place-holder").text(score);

  //local-browser-storage update!!!
  window.localStorage.setItem("score", score);
}

function updateScoreIncorrect() {
  // Plays sound when wrong answer is given
  $("#wrong-answer-sound")[0].play();
  // Gets rid of any non-alphanumeric characters (regex or regular expression?)
  dollars = dollars.replace(/[\W_]+/g, "");
  score = parseInt(score) - parseInt(dollars);
  if (score < 0) {
    $(".score").css("color", "red");
    // sound to insult player after wrong answer sound
    // .one (not .on) so each wrong answer adds the follow-up sounds just
    // once. With .on they piled up: they kept playing after the score
    // went back above zero, once more for every earlier wrong answer.
    $("#wrong-answer-sound").one("ended", () => {
      $("#insult-sound")[0].play();
    });
    $("#insult-sound").one("ended", () => {
      $("#sad-trombone-sound")[0].play();
    });
  } else {
    $(".score").css("color", "rgb(223, 223, 0)");
  }
  score = score.toString();
  $("#score-place-holder").text(score);
  //local browser storage update!!!
  window.localStorage.setItem("score", score);
}

function answerIsCorrect() {
  timedFunctionShrinkDiv();
  timedFunctionCGetRidOfDiv();
  timedFunctionMakeJeopardyBoardAppear();
  timedFunctionRemoveQuestion();
  $("#results").text("You answered correctly. Congratulations!!!");
  updateScoreCorrect();
  announceIfBoardFinished();
}

function answerIsNotCorrect() {
  timedFunctionShrinkDiv();
  timedFunctionCGetRidOfDiv();
  timedFunctionMakeJeopardyBoardAppear();
  timedFunctionRemoveQuestion();
  $("#results").text(
    `You answered incorrectly! The correct answer is ${correctAnswer}`
  );
  updateScoreIncorrect();
  announceIfBoardFinished();
}

// When every square has been played, say so (the game used to just stop)
function announceIfBoardFinished() {
  if ($(".clickable").length === 0) {
    $("#results").append(
      document.createTextNode(` That was the last clue. Final score: $${score}. Press NEW GAME to play another episode.`)
    );
  }
}

function handleUserAnswer(userAnswer) {
  // Score each question once: a second click on submit (or Enter) while
  // the question is closing used to add or take away the money again
  if (answerHandled) {
    return;
  }
  answerHandled = true;

  // Compare in lower case, but keep correctAnswer as written so the
  // "correct answer is ..." message shows it properly
  const results = similarity(
    userAnswer.toString().toLowerCase(),
    correctAnswer.toString().toLowerCase()
  );
  if (results >= 0.5) {
    answerIsCorrect();
  } else {
    answerIsNotCorrect();
  }
}
