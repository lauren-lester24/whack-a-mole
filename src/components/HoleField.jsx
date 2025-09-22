import { useContext } from "react"
import GameContext from "../game/GameContext"
import Hole from "./Hole";



export default function HoleField() {
    const { holes } = useContext(GameContext);
   
    return (
        <ul className="field">
            {holes.map((hasMole, index) => (
                <Hole key={index} hasMole={hasMole} />
            ))}
        </ul>
    )

}