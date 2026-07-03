import { useState } from "react";
import Header from "./Components/Header.jsx";
import CardContainer from "./Components/CardContainer.jsx";

export default function App() {
  
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  return (
    <>
    <Header score={score} bestScore={bestScore}></Header>
    <main>
      <CardContainer></CardContainer>
    </main>
    </>
  );
}