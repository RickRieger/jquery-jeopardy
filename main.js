// set value to button in dom
if (soundOn) {
  const elems = document.querySelectorAll("audio");
  $("h3").text("sound on");
  for (const el of elems) {
    el.muted = false;
    $("#toggle_sound")[0].checked = true;
  }
} else {
  const elems = document.querySelectorAll("audio");
  $("h3").text("sound off");
  for (const el of elems) {
    el.muted = true;
    $("#toggle_sound")[0].checked = false;
  }
}

$("#toggle_sound").change(function () {
  let button_toggle_value = $("#toggle_sound")[0].checked;
  window.localStorage.setItem("sound", button_toggle_value);
  const elems = document.querySelectorAll("audio");
  if (button_toggle_value) {
    $("h3").text("sound on");
  } else {
    $("h3").text("sound off");
  }

  for (const el of elems) {
    el.muted = !button_toggle_value;
    // el.pause();
  }
});

// Grey's out DIV and restricts a click listener
function removeSquareFromJeopardyBoard(elementID) {
  $(`#${elementID}`).removeClass("clickable");
  $(`#${elementID}`).css("background-color", "grey");
  $(`#${elementID}`).off("click", mainFunctionWhenSquareIsClicked);
  greyedOutSquaresIDsArray.push(elementID);
  window.localStorage.setItem("greyed-out-squares", greyedOutSquaresIDsArray);
  console.log("The array below is a collection of 'greyed out' squares;");
  console.log(greyedOutSquaresIDsArray);
}

function removeSquareFromJeopardyBoard2(elementID) {
  console.log(`element ID in remove square from: ${elementID}`);
  $(`#${elementID}`).removeClass("clickable");
  $(`#${elementID}`).css("background-color", "grey");
  $(`#${elementID}`).off("click", mainFunctionWhenSquareIsClicked);
}
greyedOutSquaresIDsArray = window.localStorage.getItem("greyed-out-squares");

if (greyedOutSquaresIDsArray === null) {
  greyedOutSquaresIDsArray = [];
} else {
  greyedOutSquaresIDsArray = greyedOutSquaresIDsArray.split(",");

  for (const square of greyedOutSquaresIDsArray) {
    removeSquareFromJeopardyBoard2(square);
  }
}

function mainFunctionWhenSquareIsClicked() {
  let elementId = $(this).attr("id");
  answerHandled = false; // a new question, not scored yet

  // makes the square greyed out and not 'clickable' by removing the class
  removeSquareFromJeopardyBoard(elementId);

  // makes stuff disappear and other stuff appear
  timedFunctionMakeJeopardyBoardDisappear();
  timedFunctionCreateDivToHoldQuestion();
  timedFunctionExpandDiv();

  // gradually decreases the opacity of jeopardy
  $(".app").addClass("opacity");

  // whatever user clicks on sets value
  dollars = $(this).text();

  // Each square knows its place on the board, so its clue is just
  // BOARD[column][row] (built in gameBoardBuild_andSound.js)
  questionObject = BOARD[$(this).data("column")][$(this).data("row")];
  questionFocused = questionObject.question;
  correctAnswer = questionObject.answer;

  // The answer is logged on purpose: the intro jokes "no peeking in the
  // console", and the README says you can look here if you're stuck
  console.log(`The answer is: ${correctAnswer}`);

  // A Daily Double plays its own sound; other clues play the usual one
  if (questionObject.dailyDouble) {
    $("#double-sound")[0].play();
  } else {
    $("#populate-question-sound")[0].play();
  }

  // make new DOM element to display question (some clues contain
  // formatting like <i>...</i> from the original show data)
  const newItem = $(`<h3 class = "question"></h3>`).html(
    (questionObject.dailyDouble ? "DAILY DOUBLE! " : "") + questionFocused
  );

  // display new DOM element
  timedFunctionPlaceQuestion(newItem);
  AddEventListenerAndGrabUserInput();
}

// This needs to be here for the intro/div color change
jeopardySquaresArray = $(".jeopardy-children");

// click listener for square
$(".clickable").on("click", mainFunctionWhenSquareIsClicked);

// click listener for new game button
$("#clear-all").on("click", () => {
  let sound = window.localStorage.getItem("sound");
  if (sound === "true") {
    window.localStorage.clear();
    window.localStorage.setItem("sound", true);
    window.location.href = "https://rickrieger.github.io/jquery-jeopardy/";
  } else {
    window.localStorage.clear();
    window.localStorage.setItem("sound", false);
    window.location.href = "https://rickrieger.github.io/jquery-jeopardy/";
  }
});
