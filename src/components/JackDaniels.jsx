import { useState } from "react"
import professor from "../assets/professor.png"

export default function JackDaniels(){
    // vazio -> enchendo -> cheio -> bebendo -> vazio
    const [copo, setCopo] = useState("vazio")

    function encherCopo(){
        setCopo("enchendo")
        setTimeout(() => setCopo("cheio"), 2000)
    }

    function beberCopo(){
        setCopo("bebendo")
        setTimeout(() => setCopo("vazio"), 2600)
    }

    return(
        <div className={`bar ${copo}`}>
            <img className="bar-professor" src={professor} alt="professor"></img>
            <div className="bar-jato"></div>

            <button className="bar-garrafa" aria-label="encher o copo" disabled={copo != "vazio"} onClick={() => encherCopo()}>
                <svg viewBox="0 0 44 124" width="44" height="124">
                    <rect x="15" y="0" width="14" height="14" rx="2" fill="#111111"/>
                    <path d="M16 14 H28 V34 Q28 42 38 44 Q43 46 43 52 V118 Q43 124 37 124 H7 Q1 124 1 118 V52 Q1 46 6 44 Q16 42 16 34 Z" fill="#8a4210"/>
                    <rect x="1" y="56" width="42" height="54" fill="#111111"/>
                    <rect x="4" y="59" width="36" height="48" fill="none" stroke="#ffffff"/>
                    <g fill="#ffffff" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="bold">
                        <text x="22" y="72" fontSize="8">JACK</text>
                        <text x="22" y="82" fontSize="7">DANIEL'S</text>
                        <text x="22" y="93" fontSize="7">Old No. 7</text>
                        <text x="22" y="102" fontSize="5">WHISKEY</text>
                    </g>
                </svg>
            </button>

            <button className="bar-copo" aria-label="dar o copo ao professor" disabled={copo != "cheio"} onClick={() => beberCopo()}>
                <svg viewBox="0 0 46 50" width="46" height="50">
                    <path className="bar-whisky" d="M5 12 H41 L38 46 H8 Z" fill="#c8741a"/>
                    <path d="M2 1 L6 48 H40 L44 1" fill="rgba(200, 225, 235, 0.35)" stroke="#5d6d67" strokeWidth="2"/>
                </svg>
            </button>
        </div>
    )
}
