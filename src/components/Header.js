import React from "react"
import Image from "./image"
import myprof from "../img/myprof.jpg";


function Header() {
  return (<header>
    <div className="BSU"><a  href="https://bsu.by/structure/faculties/fakultet-radiofiziki-i-kompyuternykh-tekhnologiy-d">Портфолио студента 2 курса ПИ Факультета РФиКТ БГУ</a></div>
    <div className="divprofile">
    <Image image={myprof} />
    </div>
    <h1 className="name">Круглов Ярослав Фёдорович</h1>
    <q>Мечты так и остаются мечтами, если к ним не идти</q>
  </header>
  )
  
  
}

export default Header;
