import React from "react"
import Image from "./image"
import myprof2 from "../img/myprof2.png"
import tgicon from "../img/tgicon.png"
import vibericon from "../img/vibericon.png"
import VKicon from "../img/VKicon.png"
import instagramicon from "../img/instagramicon.png"

function Footer() {
  return (<footer>
    <h1>Напишите, если заинтересовались мной:</h1>
    <Image image={myprof2} />
    <div className="telefon">
         <h2>Мой номер телефона:</h2>
         <a href="tel:+375292289435">+375-29-228-94-35</a>
    </div>
   
    <div className="Messangers">
     <a className="telegram" href="https://t.me/iarik2007" target="_blank" rel="noreferrer"><img className="tgic icon" src={tgicon} alt="Telegram" />Ярик</a><br />
     <a className="viber" href="viber://chat?number=+375292289435" target="_blank" rel="noreferrer"><img className="viberic icon" src={vibericon} alt="Viber" />Ярослав</a><br />
     <a className="vk" href="https://vk.com/id676695617" target="_blank" rel="noreferrer"><img className="VKic icon" src={VKicon} alt="VK" />Ярослав Круглов</a><br />
     <a className="instagramm" href="https://www.instagram.com/iarik20070207?igsh=MTY0bzQ1bDVkMTRtbA==" target="_blank" rel="noreferrer"><img className="instagramic icon" src={instagramicon} alt="Instagram" />Ярик Круглов</a>
    </div>
  </footer>
  )
  
  
}

export default Footer;
