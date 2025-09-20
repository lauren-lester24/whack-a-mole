import { useContext } from "react";
import GameContext from "../game/GameContext";


export default function Welcome() {
    const {start} = useContext(GameContext);
  return (
  
  <section className="welcome">
    
    <p>Welcome to Whack a Mole</p>
    <p>Click the Mole to score points before time runs out</p>
    <button onClick={start}>Start Game</button>
    
    
    </section>
  
  );
}
