import { createContext, useEffect, useState, useRef } from "react";


const NUM_HOLES = 9;
const TIME_LIMIT = 15;

const GameContext = createContext();

export function GameProvider({ children }) {
const [holes, setHoles] = useState(makeHoles());
const [score, setScore] = useState(0);
const [time, setTime] = useState(TIME_LIMIT);
const [playing, setPlaying] = useState(false);
const timer = useRef();


//keeps track of game time, ends round by calling stop

useEffect(() => {
    if(time <= 0 && playing) {
      stop();
    }
}, [time, playing]);

const start = () => {
    setScore(0);
    setPlaying(true);
    setHoles(makeHoles());
    timer.current = setInterval(
        () => setTime((time) => time - 1), 
        1000
    );
};

//Stops the game
//sets playing to false
//Reset the time to stop ticking
const stop = () => {
    setPlaying(false);
    clearInterval(timer.current);
    setTime(TIME_LIMIT);
};

const hop = () => {
    setScore((prevScore) => prevScore + 1);
    setHoles(makeHoles(holes))
}
const value = {
    holes,
    score,
    time,
    timeLimit: TIME_LIMIT,
    playing,
    start,
   stop,
   hop,
   
};
    return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

//cREATE AN ARRAY OF 9 HOLES
//We need to place a mole in random hole
//[false,false,fale,fal,fal,]
function makeHoles(prev = []){
    const newField = Array(NUM_HOLES).fill(false);
    let mole = Math.floor(Math.random() * NUM_HOLES);
    while(prev[mole]) {
        mole = Math.floor(Math.random() * NUM_HOLES);
    }
    newField[mole] = true;
    return newField;
}


export default GameContext;