// sounds for the game and a call to the randomDivColorChange() function
let intro = JSON.parse(window.localStorage.getItem("introPlayed"));

if (!greyedOutSquares && !intro && soundOn === true) {
  $("#theme-song")[0].play();
  $("#theme-song").on("ended", () => {
    $("#board-full-sound")[0].play();
    randomDivColorChange();
  });
  $("#board-full-sound").on("ended", () => {
    $(".jeopardy-children").attr({ style: "" });
    window.localStorage.setItem("introPlayed", true);
  });
} else {
  $(".jeopardy-children").attr({ style: "" });
}

// ----- Build the board from this episode's first round -----
//
// The data isn't a tidy 6 x 5 grid, so the board can't just be read off
// in order (that's what made some squares show no question):
// * some clues were never reached on the show, so they're missing;
// * a Daily Double is stored at the amount the player wagered (say
//   $1,700), not at the square's value;
// * a few categories are numbers (1987), not text.
// So: take the round's six categories in the order they appear, work out
// the round's five normal dollar values (the five most common), then
// fill each square with the clue for that category and value. A clue at
// an odd value is that category's Daily Double and goes in its empty
// square. A square that's still empty is shown greyed out.

const ROUND_ONE = ISOLATED_QUESTIONS.filter((q) => q.round === "Jeopardy!");
const dollarsToNumber = (value) => parseInt(String(value).replace(/\D/g, ""), 10);

const CATEGORY_NAMES = [];
for (const q of ROUND_ONE) {
  const name = String(q.category);
  if (!CATEGORY_NAMES.includes(name) && CATEGORY_NAMES.length < 6) {
    CATEGORY_NAMES.push(name);
  }
}

const valueCounts = {};
for (const q of ROUND_ONE) {
  const amount = dollarsToNumber(q.value);
  valueCounts[amount] = (valueCounts[amount] || 0) + 1;
}
const ROW_VALUES = Object.keys(valueCounts)
  .map(Number)
  .sort((a, b) => valueCounts[b] - valueCounts[a])
  .slice(0, 5)
  .sort((a, b) => a - b);

// BOARD[column][row] = the clue for that square, or null
const BOARD = CATEGORY_NAMES.map((name) => {
  const clues = ROUND_ONE.filter((q) => String(q.category) === name && q.question && q.answer);
  const unused = [...clues];
  const column = ROW_VALUES.map((amount) => {
    const index = unused.findIndex((q) => dollarsToNumber(q.value) === amount);
    return index === -1 ? null : unused.splice(index, 1)[0];
  });
  // A clue left over is the Daily Double: its value is the wager, which
  // can be any amount (even one that matches another row). It belongs in
  // the category's empty square.
  for (const leftover of unused) {
    const emptyRow = column.indexOf(null);
    if (emptyRow !== -1) {
      column[emptyRow] = { ...leftover, dailyDouble: true };
    }
  }
  return column;
});

// Category row
CATEGORY_NAMES.forEach((name, i) => {
  const header = $(`<div id="jeopardy-child-${i}" class="jeopardy-children-top-row"></div>`);
  header.text(name);
  jeopardyContainer.append(header);
});

// Dollar rows. Each square remembers its column and row, so a click can
// find its clue directly. The id pattern (category letters + row + column)
// is the same as before, so a game saved in the browser still greys out
// the right squares.
ROW_VALUES.forEach((amount, row) => {
  CATEGORY_NAMES.forEach((name, column) => {
    const id = `${name.replace(/[\W_]+/g, "")}${11 + row}${column}`;
    const square = $(`<div id="${id}" class="jeopardy-children"></div>`);
    square.text(`$${amount.toLocaleString()}`);
    square.attr({ "data-row": row, "data-column": column });
    if (BOARD[column][row]) {
      square.addClass("clickable");
    } else {
      square.addClass("unavailable").attr("title", "This clue wasn't played on the show");
    }
    jeopardyContainer.append(square);
  });
});

const userName = window.localStorage.getItem("userName");

// Opening this page directly (without the name form) used to say
// "Welcome null!"
$("#welcome-message").text(userName ? `Welcome ${userName}!` : "Welcome!");

$("#clear-all").css("display", "block");
