import React from "react";
import './button.css';

function button({ type, text, size, action}) {
    return (
        <button
            className = { `btn-react ${type} ${size}`}
            onClick = {() => action()}
        >
            {text}
        </button>
    );
}

export default Button;