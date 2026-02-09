export default function Die({value, isHeld, holdDie, gameWon}){
    const style = {
        backgroundColor: isHeld ? "#59E391" : "#FFF"
    }

    return <button style={style} onClick={holdDie} disabled={gameWon}>{value}</button> 
}