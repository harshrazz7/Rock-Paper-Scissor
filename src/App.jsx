import { useState } from "react";

export default function App() {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");

  const moves = ["Rock", "Paper", "Scissor"];

  function play(userChoice) {
    const compChoice = moves[Math.floor(Math.random() * 3)];

    setUserMove(userChoice);
    setComputerMove(compChoice);

    if (userChoice === compChoice) {
      setResult("Draw 🤝");
    } else if (
      (userChoice === "Rock" && compChoice === "Scissor") ||
      (userChoice === "Paper" && compChoice === "Rock") ||
      (userChoice === "Scissor" && compChoice === "Paper")
    ) {
      setResult("You Win 🎉");
    } else {
      setResult("Computer Wins 💻");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Rock Paper Scissors</h1>

      <button onClick={() => play("Rock")}>🪨 Rock</button>
      <button onClick={() => play("Paper")}>📄 Paper</button>
      <button onClick={() => play("Scissor")}>✂️ Scissor</button>

      <h2>You: {userMove}</h2>
      <h2>Computer: {computerMove}</h2>
      <h2>{result}</h2>
    </div>
  );
}