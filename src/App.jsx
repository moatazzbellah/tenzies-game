import Die from "./components/Die"
import { useState, useRef, useEffect } from "react"
import Confetti from "react-confetti"


export default function App() {
  let [dice, setDice] = useState(() => generateDice());
  let [rollCounter, setRollCounter] = useState(0);
  const buttonRef = useRef(null);

  const gameWon = dice.every(curr => curr.value === dice[0].value && curr.isHeld);

  useEffect(() => {
    if (gameWon) buttonRef.current.focus()
  }, [gameWon])

  function generateDice() {
    return new Array(10).fill(0).map((curr, i) => ({
      id: i,
      value: Math.ceil(Math.random() * 6),
      gameWon: false,
      isHeld: false
    }))
  }

  function rollDice(){
    if(gameWon){
      setDice(generateDice)
      setRollCounter(0);
      return
    }


    setRollCounter(prev => prev + 1);    
    setDice(oldDice => oldDice.map(die => {
      return !die.isHeld ? {...die, value: Math.ceil(Math.random() * 6)} : die 
    }));
  }

  function holdDie(i){
    setDice(oldDice => oldDice.map(die => {
      return die.id === i ? {...die, isHeld: !die.isHeld} : die
    }))
  }

  let diceElements = dice.map(die => <Die key={die.id} value={die.value} isHeld={die.isHeld} holdDie={() => holdDie(die.id)} gameWon={gameWon}/>)
  return (<main>
    {gameWon &&<Confetti width={window.innerWidth} height={window.innerHeight} gravity={0.3} recycle={false} />}
    <div className="tenzies">
      <h1>Tenzies</h1>
      <p>Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
      <span>Rolls: {rollCounter}</span>
      <div className="dice">
        {diceElements}
      </div>
      <button ref={buttonRef} className="roll-btn" onClick={rollDice}>{gameWon ? "New Game" : "Roll Dice"}</button>
    </div>
  </main>)
}