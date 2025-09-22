import { useContext } from "react";
import GameContext from "../game/GameContext";


export default function Hole({ hasMole, index }) {
const {hop} = useContext(GameContext)
    return  <li className={` hole ${hasMole ? "mole" : ""}`} onClick={hop}></li>;
    

}