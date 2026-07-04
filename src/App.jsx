import { useState } from "react";
import Header from "./Components/Header.jsx";
import CardContainer from "./Components/CardContainer.jsx";
import "./App.css"

export default function App() {
  
  const [clickedList, setClickedList] = useState([])
  const [bestScore, setBestScore] = useState(0);
  return (
    <>
    <Header clickedList={clickedList} bestScore={bestScore}></Header>
    <main>
      <p className="instructions">Don't click the same card twice!</p>
      <CardContainer 
        clickedList={clickedList} 
        setClickedList={setClickedList}
        bestScore={bestScore}
        setBestScore={setBestScore}
      ></CardContainer>
    </main>
    </>
  );
}