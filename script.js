const boxes = document.querySelectorAll(".box");
const restartGame = document.querySelector("#restart");

const playerX = localStorage.getItem("playerX");
const playerO = localStorage.getItem("playerO");

document.getElementById("player1").innerText = `${playerX}`;
document.getElementById("player2").innerText = `${playerO}`;

const winner = document.getElementById("winnerAnnouncement");

const turnText = document.getElementById("tt");

turnText.innerText = `${playerX}`;

let turnX = true;

const winPattern = [
  [0, 1, 2],
  [0, 4, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const enableBtns = () => {
  turnX = true;
  for (let box of boxes) {
    box.innerText = "";
    box.style.backgroundColor = "rgba(124, 140, 173, 0.722)";
    box.disabled = false;
    box.classList.remove("blink");
  }
  turnText.innerText = `${playerX}`;
  winner.innerText = "";
};

const disableBtns = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const checkWinner = () => {
  for (let pattern of winPattern) {
    let box1 = boxes[pattern[0]];
    let box2 = boxes[pattern[1]];
    let box3 = boxes[pattern[2]];

    let posi1 = box1.innerText;
    let posi2 = box2.innerText;
    let posi3 = box3.innerText;
    if (posi1 != "" && posi2 != "" && posi3 != "") {
      if (posi1 === posi2 && posi2 === posi3) {
        console.log("Winner is " + posi1);
        winner.innerText = `Winner is ${posi1 === "X" ? playerX : playerO} 🎉`;
        box1.classList.add("blink");
        box2.classList.add("blink");
        box3.classList.add("blink");
        disableBtns();
        return;
      }
    }
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Button clicked");
    if (turnX) {
      box.innerText = "X";
      turnX = false;
      turnText.innerText = `${playerO}`;
    } else {
      box.innerText = "O";
      turnX = true;
      turnText.innerText = `${playerX}`;
    }
    box.style.backgroundColor = "rgba(91, 123, 187, 0.722)";
    box.disabled = true;
    checkWinner();
  });
});

restartGame.addEventListener("click", enableBtns);
