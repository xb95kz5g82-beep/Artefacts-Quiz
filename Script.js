function checkAnswer(answer) {
  let result = document.getElementById("result");
  if (answer === "A") {
    result.textContent = "Correct! We bought it in Istanbul.";
  } else {
    result.textContent = "Oops, try again!";
  }
}
