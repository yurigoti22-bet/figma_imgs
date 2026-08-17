import { useState } from "react";

export default function Header(){
    const [ menuAtivo, setMenuativo] = useState(false);

    const toggleMenu = () =>{
        SetMenuAtivo(!menuAtivo);''

    };

    return(
        <>
            <header className="header">
                <h1 className="logo">Pizza fiep</h1>

                {/*Quando clica, chama a função toggLeMenu */}
                <div className="meu-toggle" onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>


                </div>
            </header>
        </>
    )
}