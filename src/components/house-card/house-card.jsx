import React from "react";
import Button from "../button/button";
import './house-card.css';

function HouseCard({imgSrc, title, price, city, rooms}) {
    
    
    return (
        <div>
            
            {/* Imagen de la vivienda */}
            <img src={imgSrc} alt={title} />

            {/* Información de la vivienda */}
            <h1>{title}</h1>
            <p>Precio: {price}€</p>
            <p>Ciudad: {city}</p>
            <p>Habitaciones: {rooms}</p>

            {/* Botón que hace console.log al hacer clic */}
            <button
                type="primary"
                text="Ver Detalles"
                size="large"
                // action={handleClick}
                action={() => {
                    console.log(`Ver detalles de ${title}`)
                }}
            />

        </div>
    );
}

export default HouseCard

