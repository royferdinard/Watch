import React from "react";
import { useState,useRef,useEffect } from "react";

const StopWatch = ()=>{
    const [isRunning, setIsRunning]= useState(false);
    const [elapseTime, setElapseTime]=useState(0);
    const intervalIdRef = useRef(null)
    const starttimeRef = useRef(0)

    useEffect(()=>{
        if(isRunning){
          intervalIdRef.current=  setInterval(() => {
            setElapseTime(Date.now()-starttimeRef.current)
        }, 10);
        }
        return ()=>{
            clearInterval(intervalIdRef.current)
        }
    },[isRunning]);
    const start =()=>{
        setIsRunning(true);
        starttimeRef.current =Date.now() - elapseTime

    }

    const stop = ()=>{
        setIsRunning(false)

    }

    const reset =()=>{
        setElapseTime(0);
        setIsRunning(false)
    }

    const formatTime = ()=>{

        let hours = Math.floor(elapseTime/(1000 *60*60));
        let min = Math.floor(elapseTime/(1000 * 60)% 60);
        let sec = Math.floor(elapseTime/(1000 )% 60);
        let minSec = Math.floor((elapseTime % 1000 )/10);

        hours = String(hours).padStart(2,"0");
        min = String(min).padStart(2,"0");
        sec = String(sec).padStart(2,"0")
        minSec = String(minSec).padStart(2,"0")
        return (`${hours}:${min}:${sec}:${minSec}`)
    }
    return(
        <>

        <div className="w-[100vw] h-[100vh] p-4 flex flex-col items-center justify-center bg-gray-900">


            <div className="w-full h-45 bg-gray-700 flex flex-col items-center justify-start p-4 rounded-xl border-2 border-gray-500">


                <div className="text-white  text-5xl font-sans font-bold cursor-cell">
                    {formatTime()}
                </div>
                <div className="w-full flex items-center flex-row gap-4 justify-around py-4">
                    <button className="bg-green-900 shadow-white w-[30%] h-10 md:w-35 rounded-md md:h-12 text-white border-2 border-green-50 flex flex-col items-center justify-center hover:bg-green-500 transition-all duration-300 cursor-pointer" onClick={start}>Start</button>
                    <button className="bg-red-900 shadow-white w-[30%] md:w-35 h-10 rounded-md md:h-12 text-white border-2 border-red-50 flex flex-col items-center justify-center hover:bg-red-500 transition-all duration-300 cursor-pointer" onClick={stop}>Stop</button>
                    <button className="bg-blue-900 shadow-white w-[30%] md:w-35 h-10 rounded-md md:h-12 text-white border-2 border-blue-50 flex flex-col items-center justify-center hover:bg-blue-500 transition-all duration-300 cursor-pointer" onClick={reset}>Reset</button>
                </div>


            </div>


        </div>
        </>
    )
}
export default StopWatch