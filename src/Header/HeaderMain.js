import { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch , FaBars } from "react-icons/fa";
import { FaXmark } from 'react-icons/fa6';

function HeaderMain({ikonToko,ikonPusat}) {

    const MENU = [
        "Pokédex",
        "Video Games & Apps",
        "Trading Card Game",
        "Merchandise",
        "Play! Pokémon Events",
        "Animation",
        "News",
        "Features & Strategy",
    ];

    const [active, setActive] = useState(MENU[0]);
    const [open , setOpen] = useState(false);

    const renderMenu = MENU.map((item) => {
        return(
            <li key={item}>
                <button
                    type="button"
                    onClick={() => setActive(item)}
                    aria-current={active === item ? "page" : undefined}
                    className={`border-b-2 py-2 ${active === item
                            ? " text-red-700"
                            : "border-transparent hover:text-red-700"
                        }`}
                >
                    {item}
                </button>
            </li>
        );
    })

    return (
        <>
            <section className="hidden border-b border-gray-200 bg-white text-gray-800 lg:block">
                <div className="mx-auto flex h-12 max-w-screen-xl items-center gap-4 px-6 text-sm">

                    <Link to="https://www.pokemoncenter.com/?srsltid=AY6E961gvvcA5BeOSxv8XjNRmHNzmkezrCuuskx9HHZBahLubwzr7_cG" 
                        className="
                            transition-colors duration-500 ease-out
                            flex items-center gap-2
                            hover:text-blue-700 hover:underline active:opacity-80
                        "
                    >
                        <img src={ikonToko} alt="" className="h-5 w-5" /> Shop Pokémon Center ↗
                    </Link>
                    
                    <Link to="https://trainer.pokemon.com/" 
                        className="
                            hidden items-center gap-2 border-l border-gray-200 pl-4 md:flex
                            transition-colors duration-500 ease-out
                            hover:text-blue-700 hover:underline active:opacity-80
                        "
                    >
                        <img src={ikonPusat} alt="" className="h-5 w-5" /> Visit Pokémon Trainer Central
                    </Link>

                    <button type="button" className="ml-auto rounded-full bg-gray-100 px-4 py-2 font-semibold hover:bg-gray-200">
                        <FaSearch className="inline"/> Search
                    </button>

                </div>
            </section>

            <section className="sticky top-0 z-10 bg-white text-gray-800 shadow-sm">
                <div className="mx-auto flex max-w-screen-xl flex-wrap items-center px-6 py-3 lg:flex-nowrap lg:gap-10">
                    <Link to="https://www.pokemon.com/us">
                        <img src="/logo-pokemon.png" alt="Logo" className="h-11 w-auto" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        className="
                            ml-auto rounded-lg border border-gray-200 px-4 py-2 lg:hidden
                            active:border active:border-blue-500
                        "
                    >
                        {open ? 
                            <FaXmark/>
                            : 
                            <FaBars/> 
                        }
                    </button>

                    <nav className={`${open ? "block" : "hidden"} w-full lg:block lg:w-auto`}>
                        <ul className="flex flex-col gap-x-6 lg:flex-row lg:flex-wrap">
                            {renderMenu}
                        </ul>
                    </nav>
                </div>
            </section>
        </>
    );

}

export default HeaderMain;