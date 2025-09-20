import { useContext } from "react"
import GameContext from "../game/GameContext"



export default function HoleField() {
    const {holes} = useContext(GameContext);
    return <h1>HoleField</h1>;
    
}