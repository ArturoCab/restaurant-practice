
import Yuta_cert from './images/Yuta_cert.png';
import naruto from './images/naruto_chasu.png';
import "./web/style/style.css";

const home=`        
        <div class="card">
            <div class="yutaSensei">
                <img src=${Yuta_cert} alt="Kanpai" class="cert">
            </div>
            <p>Ven a Ebisumaru a probar nuestro Ramen<br>
            Con nuestro chef Yuta 先生</p>
        </div>
        <div class="card">
            <div class="yutaSensei">
                <img src=${naruto} alt="" class="ramen">
            </div>
            <p> Una taquito de ojo para abrir el apetito con este ramen de Chasu y naruto</p>
        </div>
`;
const location=`
Martes a domingo
        13:00-20:00
        <table>
            <tr>
                <td>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3734.5964236544846!2d-100.38139232416655!3d20.60453250221285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d35b3a3338ffff%3A0x5a007bb171a1ea74!2sCalle%20Cto.%20Alamos%2043-PISO%203%2C%20Alamos%202da%20Secc%2C%2076160%20Santiago%20de%20Quer%C3%A9taro%2C%20Qro.!5e0!3m2!1ses!2smx!4v1775763441544!5m2!1ses!2smx" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </td>
                <td>
                    📍QRO Cto.Álamos 43, Piso 3
                </td>
            </tr>
            <tr>
                <td>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.902517401398!2d-103.36608862416531!3d20.673544599882874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ae0376c9e6db%3A0xd0b86a860cd3c0d8!2sC.%20Manuel%20L%C3%B3pez%20Cotilla%201223-A1%2C%20Col%20Americana%2C%20Americana%2C%2044160%20Guadalajara%2C%20Jal.!5e0!3m2!1ses!2smx!4v1775763642387!5m2!1ses!2smx" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </td>
                <td>
                    📍GDL Lopez cotilla 1223 A1
                </td>
            </tr>
            <tr>
                <td>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.2074154068896!2d-103.40259542416558!3d20.661138900302397!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428add5f0c485d3%3A0x5c8577b191fafeac!2sC.%20Ermita%201406%2C%20Chapalita%20Sur%2C%2045046%20Zapopan%2C%20Jal.!5e0!3m2!1ses!2smx!4v1775763664834!5m2!1ses!2smx" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </td>
                <td>
                    📍GDL C.Ermita 1406
                </td>
            </tr>
            <tr>
                <td>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.845154206535!2d-103.37044082416531!3d20.675877799804145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ae1ad340df35%3A0x723921e31774fa2b!2sC.%20Jos%C3%A9%20Mar%C3%ADa%20Morelos%201573%2C%20Col%20Americana%2C%20Americana%2C%2044600%20Guadalajara%2C%20Jal.!5e0!3m2!1ses!2smx!4v1775763698718!5m2!1ses!2smx" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </td>
                <td>
                    📍GDL C.Morelos 1573 D
                </td>
            </tr>
        </table>
`;

const about=`This is a real restaurant for <a href="https://www.instagram.com/cocina_japonesa_yuta/"> @Yuta Sensei</a><br>
        It is in spanish because the restaurants are located in Mexico`;

const menu=`
    <ul>
        <li>
            <a href="https://drive.google.com/file/d/1Nmn1B_A2PLD4pyrw2xBHg2qUGb2FV8dl/view?usp=drive_link" target="_blank">
                Menu Guadalajara 
            </a>

        </li>
        <li>
            <a href="https://drive.google.com/file/d/1wvuklM31i4dt8q8cx7saJ6EnDis9ZGgs/view?usp=drive_link" target="_blank">
                Menu Queretaro
            </a>

        </li>
    </ul>
`;

const contentDict={
    "home":home, 
    "location":location,
    "menu":menu,
    "about":about,
}
var lastState="home";

const content = document.querySelector("#content");
const nav= document.querySelector("header");
console.log(nav);
content.innerHTML=contentDict["home"];

nav.addEventListener("click",(e)=>{
    e.preventDefault();
    let btn=e.target.value||"home";
    if(btn!==lastState){
        content.innerHTML=contentDict[btn];
        lastState=btn;
    }
});

