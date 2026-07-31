function CardPais ({imagen, textAlt, text}: {imagen: string; textAlt: string; text: string}) {
    return (
        <article className="flex items-center gap-4">
            <img src={imagen} alt={textAlt} className="h-12 w-auto object-contain" />
            <p className="text-center font-ligth">{text}</p>
        </article>
    );
}

export default CardPais;