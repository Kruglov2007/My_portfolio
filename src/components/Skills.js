import React, { useState } from "react"
import { FaDatabase, FaGithub } from "react-icons/fa";
import { FaPython } from "react-icons/fa6";
import { DiAndroid } from "react-icons/di";
import { AiTwotoneLeftSquare } from "react-icons/ai";
import HorImg from "./ImgHorizontal";
import HTML1 from "../img/HTML1.jpg";
import CSS1 from "../img/CSS1.jpg";
import JS1 from "../img/JS1.jpg";
import JS2 from "../img/JS2.jpg";
import Web from "../img/Web.jpg";
import FRONT from "../img/Frontend.jpg";
import C1 from "../img/C1.jpg";
import C2 from "../img/C2.jpg";
import CP1 from "../img/C++1.jpg";
import CP2 from "../img/C++ 2.jpg";
import Python1 from "../img/Python1.jpg";
import Python2 from "../img/Python2.jpg";
import Python3 from "../img/Python3.jpg";
import Programming from "../img/Programming.jpg";
import SQL1 from "../img/SQL1.jpg";
import SQL2 from "../img/SQL2.jpg";
import SQL3 from "../img/DATA3.jpg"
import CAT from "../img/Cat.jpg";
import Vibe from "../img/VibeCod.jpg";
import BrainStorm from "../img/BrainStorm.jpg";
import Think from "../img/ThinkCr.jpg";

function Skills() {
  const [isWebOpen, setWebIsOpen] = useState(false);
  const [isCOpen, setCIsOpen] = useState(false);
  const [isCATOpen, setCATIsOpen] = useState(false);
  const [isPythonOpen, setPythonIsOpen] = useState(false);
   const [isSQLOpen, setSQLIsOpen] = useState(false);
  const toggleWeb = ()=>{
    setWebIsOpen(!isWebOpen);
  };
   const toggleC = ()=>{
    setCIsOpen(!isCOpen);
  };
   const togglePython = ()=>{
    setPythonIsOpen(!isPythonOpen);
  };
   const toggleSQL = ()=>{
    setSQLIsOpen(!isSQLOpen);
  };
   const toggleCAT = ()=>{
    setCATIsOpen(!isCATOpen);
  };
  return (<section>
    <h1>Мои умения и навыки:</h1>
    <ol className="skill">
        <li>Вёрстка сайтов используя HTML, CSS, JS и react (скоро и TS) <AiTwotoneLeftSquare  className={`arrow ${isWebOpen ? "rotated" : ""}`} onClick={toggleWeb}/>
        {isWebOpen&&<div>
          <HorImg image={HTML1} />
          <HorImg image={CSS1} />
          <HorImg image={JS1} />
          <HorImg image={JS2} />
          <HorImg image={Web} />
          <HorImg image={FRONT} />
        </div>}
        </li>
        <li>Знаю С++ и немного С <DiAndroid /> <AiTwotoneLeftSquare  className={`arrow ${isCOpen ? "rotated" : ""}`} onClick={toggleC}/> 
         {isCOpen&&<div>
           <HorImg image={C1} />
           <HorImg image={C2} />
           <HorImg image={CP1} />
           <HorImg image={CP2} />

         </div>}
        </li>
        <li>Умею писать на Python <FaPython /> <AiTwotoneLeftSquare  className={`arrow ${isPythonOpen ? "rotated" : ""}`} onClick={togglePython}/>
        {isPythonOpen&& <div>
          <HorImg image={Python1} />
          <HorImg image={Python2} />
          <HorImg image={Python3} />
          <HorImg image={Programming} />
         </div>}
        </li>
        <li>Знаком с SQL <FaDatabase /> <AiTwotoneLeftSquare  className={`arrow ${isSQLOpen ? "rotated" : ""}`} onClick={toggleSQL}/> 
         {isSQLOpen&& <div>
          <HorImg image={SQL1} />
          <HorImg image={SQL2} />
          <HorImg image={SQL3} />
          </div>}
        </li>
        <li>Неплохо владею Exel, ИИ, фотошопом и GitHub<FaGithub /> <AiTwotoneLeftSquare  className={`arrow ${isCATOpen ? "rotated" : ""}`} onClick={toggleCAT} />
         {isCATOpen&&<div>
          <HorImg image={Vibe} />
          <HorImg image={BrainStorm} />
          <HorImg image={Think} />
          <HorImg image={CAT} />
          </div>}
        </li>
    </ol>
  </section>
  )
  
  
}

export default Skills;