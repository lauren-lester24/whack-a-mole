import { useContext } from "react";
import GameContext from "./game/GameContext";
import ScorePanel from "./components/Score.Panel";
import Welcome from "./components/Welcome";
import HoleField from "./components/HoleField";

export default function App() {
  const { playing } = useContext(GameContext);

  console.log("playing", playing);
 return(
  <>
   <h1>Whack a Mole</h1>
   {playing ? (
<>
  <ScorePanel />
  <HoleField />
</>

   ) : ( 
 
 <Welcome />
   )}
</>
 );
}
