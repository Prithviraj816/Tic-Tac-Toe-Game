console.log("Welcome to Tic Tac Toe.");
let audioTurn = new Audio("ting.mp3");
let turn = "X";
let isGameOver = false;

//Function to change the turn 
const changeTurn = () => {
    if(turn === "X") {
        return "O";
    } 
    return "X";
}

//Function to check for a win 
const checkWin = () => {
    let boxText = document.getElementsByClassName("boxtext");
    let wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [6, 7, 8],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    wins.forEach(e => {
        if((boxText[e[0]].innerText === boxText[e[1]].innerText) && (boxText[e[1]].innerText === boxText[e[2]].innerText) && (boxText[e[0]].innerText !== "")) {
            document.querySelector(".info").innerText = boxText[e[0]].innerText + " Won";
            isGameOver = true;
            document.querySelector(".imgBox").getElementsByTagName("img")[0].style.width = "200px";
        }
    })
}

// Main logic for the game
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element => {
    let boxText = element.querySelector(".boxtext");
    element.addEventListener("click", () => {
        if(boxText.innerText === "") {
            boxText.innerText = turn;
            turn = changeTurn();
            audioTurn.play();
            checkWin();
            if(!isGameOver) {
                document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
            }
        }
    })
});

// Adding event listener on reset button 
let reset = document.querySelector("#reset");
reset.addEventListener("click", () => {
    let boxTexts = document.querySelectorAll(".boxtext");
    Array.from(boxTexts).forEach(element => {
        element.innerText = "";
    });
    turn = "X";
    isGameOver = false;
    document.getElementsByClassName("info")[0].innerText = "Turn for " + turn;
    document.querySelector(".imgBox").getElementsByTagName("img")[0].style.width = "0px";

})

