const jeopardyContainer = $("#jeopardy-container");
let DIV_index_Numbers_Array = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
  22, 23, 24, 25, 26, 27, 28, 29,
];
let dollars = "";
let showNumbersArray = [];
let ISOLATED_QUESTIONS = [];
let greyedOutSquaresIDsArray = [];
let jeopardySquaresArray = [];
let questionObject = "";
let answerHandled = false; // set once the current question has been scored
let questionFocused = "";
let correctAnswer = "";
let userAnswer = "";
let newCategory = "";
let iterationNumForDivIds = 10;
let indexForDivColorChange = 0;
let soundOn = JSON.parse(window.localStorage.getItem("sound"));
let greyedOutSquares = window.localStorage.getItem("greyed-out-squares");
let score = window.localStorage.getItem("score");
let showNum = window.localStorage.getItem("show-num");
