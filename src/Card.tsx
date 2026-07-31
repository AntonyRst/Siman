import siman from "./assets/logo_siman_welcome_page.png"
import CardPais from "./CardPais";
import salvador from "./assets/elsalvador.png"
import guatemalaimg from "./assets/guatemala.png"
import nicaraguaimg from "./assets/nicaragua.png"
import costaricaimg from "./assets/costarica.png"

const elsalvador = {
    imagen: salvador,
    textAlt: "Imagen de El Salvador",
    text: "El Salvador"
};
const guatemala = {
    imagen: guatemalaimg,
    textAlt: "Imagen de guatemala",
    text: "Guatemala"
};
const nicaragua = {
    imagen: nicaraguaimg,
    textAlt: "Imagen de Nicaragua",
    text: "Nicaragua"
};
const costarica = {
    imagen: costaricaimg,
    textAlt: "Imagen de Costa Rica",
    text: "Costa Rica"
};

function Card () {
    return (
        <article className="mx-auto w-fit space-y-15">
            <img src={siman} alt="Logo Siman" className="h-16 w-auto object-contain mx-auto" />
            
            <p className="text-center font-light text-[1.3rem]">Elige tu país</p>

            <article className="flex gap-35">
                <CardPais {...elsalvador} />
                <CardPais {...guatemala} />
                <CardPais {...nicaragua} />
                <CardPais {...costarica} />
            </article>
        </article>
    );
}

export default Card;   