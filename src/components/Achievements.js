
import React, { useState } from "react"; 
import { AiTwotoneLeftSquare } from "react-icons/ai";
import VertImg from "./ImgVertical";
import HorImg from "./ImgHorizontal";
import attestat9 from "../img/attestat9.jpg";
import attestat11 from "../img/Attestat.jpg";
import math2 from "../img/math2.jpg";
import math from "../img/math_group_work.jpg";
import math1 from "../img/Kenguru.jpg";
import math3 from "../img/Kenguru2.jpg";
import Belka from "../img/Belka.jpg";
import Bellit from "../img/Bellit.jpg";
import Biologia from "../img/biology.jpg";
import Juravl from "../img/Juravlik.jpg";
import Karate1 from "../img/place1_karate.jpg";
import Karate2 from "../img/place2_karate.jpg";
import Chemistry from "../img/chemistry.jpg";
import fizika from "../img/fiziks.jpg";
import karate3 from "../img/karate1.jpg";
import karate4 from "../img/katate2.jpg";
import math4 from "../img/mathol1.jpg";
import russian from "../img/russian_curs.jpg";

function Achievments() {
   const [isAttestatOpen, setIsAttestatOpen] = useState(false);
   const [isOpen, setIsOpen] = useState(false);
   const [isBotOpen, setIsBotOpen] = useState(false);
    const [isChannelOpen, setIsChannelOpen] = useState(false);

  // 2. Функция, которая будет менять состояние при клике
  const toggleDropdown1 = () => {
    setIsAttestatOpen(!isAttestatOpen);
  };
   const toggleDropdown2 = () => {
    setIsOpen(!isOpen);
  };
   const toggleDropdown3 = () => {
    setIsBotOpen(!isBotOpen);
  };
   const toggleDropdown5 = () => {
    setIsChannelOpen(!isChannelOpen);
  };

  return (<section className="section2">
    <h1>Мои достижения:</h1>
    <ol className="achiv">
        <li>Идеальный балл аттестата за 9 и почти идеальный за 11 класс <AiTwotoneLeftSquare  className={`arrow ${isAttestatOpen ? "rotated" : ""}`} onClick={toggleDropdown1}/>
        {isAttestatOpen&&<div className="Attestat">
          <HorImg image={attestat9}  />
          <HorImg image={attestat11}  />
          </div>}
        </li>
        <li>Победы в различных олимпиадах и спорте(карате) <AiTwotoneLeftSquare className={`arrow ${isOpen ? "rotated" : ""}`} onClick={toggleDropdown2} />
        {isOpen&&<div className="Olympiads">
          <VertImg image={math2}/>
          <VertImg image={math}/>
          <VertImg image={math1}/>
          <VertImg image={math3}/>
          <VertImg image={Belka}/>
          <VertImg image={Bellit}/>
          <VertImg image={Biologia}/>
          <VertImg image={Juravl}/>
          <VertImg image={Karate1}/>
          <VertImg image={Karate2}/>
          <HorImg image={karate3} />
          <HorImg image={karate4} />
          <HorImg image={math4} />
          <HorImg image={fizika} />
          <HorImg image={Chemistry} />
          <HorImg image={russian} />
        </div>}
        </li>
        <li>Свой ТГ бот для куфара <AiTwotoneLeftSquare className={`arrow ${isBotOpen ? "rotated" : ""}` } onClick={toggleDropdown3}/>
       {isBotOpen&&<div><a href="https://t.me/Kruglov_Search_bot"  target="_blank" rel="noreferrer">@Kruglov_Search_bot</a></div>}
        </li>
        <li>Это портфолио написанное с использованием react</li>
        <li>Свой ТГ-каналл где я публикую ссылки на свои проекты и другое <AiTwotoneLeftSquare className={`arrow ${isChannelOpen ? "rotated" : ""}`} onClick={toggleDropdown5} />
         {isChannelOpen&&<div><a href="https://t.me/kruglyar"  target="_blank" rel="noreferrer">https://t.me/kruglyar</a></div>}
        </li>
    </ol>
  </section>
  )
  
  
}

export default Achievments;
