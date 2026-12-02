// check local storage for previous show number
// selected randomly (an episode of jeopardy).
// If nothing is present, generate a random game show number.
if (showNum === null) {
  // Only pick episodes with a full first-round board: six categories and
  // at least five clues at the round's dollar values. (A few episodes in
  // the data are incomplete and would leave the board short.)
  const firstRound = {};
  for (const q of QUESTIONS) {
    if (q.round === "Jeopardy!") {
      const episode = (firstRound[q.showNumber] = firstRound[q.showNumber] || { categories: new Set(), clues: 0 });
      episode.categories.add(String(q.category));
      episode.clues++;
    }
  }
  for (const [number, episode] of Object.entries(firstRound)) {
    if (episode.categories.size >= 6 && episode.clues >= 25) {
      showNumbersArray.push(Number(number));
    }
  }

  showNum = random(showNumbersArray);
  window.localStorage.setItem("show-num", showNum);

  for (i = 0; i < QUESTIONS.length; i++) {
    if (QUESTIONS[i].showNumber === showNum) {
      ISOLATED_QUESTIONS.push(QUESTIONS[i]);
    }
  }
  console.log(ISOLATED_QUESTIONS);
} else {
  showNum = parseInt(showNum);
  console.log("number 2");
  for (i = 0; i < QUESTIONS.length; i++) {
    if (QUESTIONS[i].showNumber === showNum) {
      ISOLATED_QUESTIONS.push(QUESTIONS[i]);
    }
  }
  console.log(ISOLATED_QUESTIONS);
}

// Check local storage for the game score if null, set to 0
// if not, make sure css adjusts accordingly to a positive or negative value.
if (score === null) {
  score = 0;
} else {
  score = parseInt(score);
}

if (score < 0) {
  $(".score").css("color", "red");
} else {
  $(".score").css("color", "rgb(223, 223, 0)");
}
// sets score after checking local storage
$("#score-place-holder").text(score);
