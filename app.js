let boxes = document.querySelectorAll(".box"); 
let restartBtn = document.querySelector("#restart-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let title = document.querySelector("#title");

let turnO = true; 
let gameActive = true; 
let moveCount = 0; // ADDED: Track moves for draw detection

const winPatterns = [
  [0, 1, 2], [0, 3, 6], [0, 4, 8],
  [1, 4, 7], [2, 5, 8], [2, 4, 6],
  [3, 4, 5], [6, 7, 8]
];

boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (!gameActive || box.innerText !== "") return;
    
    if (turnO) {
      box.innerText = "O";
      box.style.color = "#370617"; 
      turnO = false;
    } else {
      box.innerText = "X";
      box.style.color = "#370617"; 
      turnO = true;
    }
    
    moveCount++; // ADDED: Increment move count
    
    title.innerText = turnO ? "O's Turn" : "X's Turn";
    
    checkWinner();
    checkDraw(); // ADDED: Check for draw
  });
});

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        console.log(`Winner: ${pos1}`);
        showWinner(pos1);
        highlightWinningBoxes(pattern);
        gameActive = false;
        return;
      }
    }
  }
};

// ADDED: Draw detection function
const checkDraw = () => {
  if (moveCount >= 9 && gameActive) {
    console.log("Game Draw!");
    showDraw();
    gameActive = false;
  }
};

// ADDED: Show draw message
const showDraw = () => {
  msg.innerText = "Game ended in a Draw!";
  msgContainer.classList.remove("hide");
  title.innerText = "It's a Draw!";
};

const highlightWinningBoxes = (pattern) => {
  pattern.forEach(index => {
    boxes[index].style.backgroundColor = "#FFBA08";
    boxes[index].style.boxShadow = "0 0 2rem #FFBA08";
  });
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations! Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  title.innerText = `${winner} Wins!`;
};

const resetGame = () => {
  turnO = true;
  gameActive = true;
  moveCount = 0; // ADDED: Reset move count
  title.innerText = "Tic Tac Toe";
  
  boxes.forEach(box => {
    box.innerText = "";
    box.style.backgroundColor = "#E85D04";
    box.style.boxShadow = "0 0 2rem #6A040F";
    box.style.color = "#370617";
  });
  
  msgContainer.classList.add("hide");
};

restartBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);

document.addEventListener("keydown", (e) => {
  if (e.key === "r" || e.key === "R") {
    resetGame();
  }
});
