import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import PokemonCard from "./Component/PokemonCard";
import AdvancedSearch, { matchAdvanced, EMPTY_FILTER } from "./Component/AdvancedSearch";

/* Animasi hover: naik sedikit lalu balik lagi (tanpa forwards).
   Yang di-hover pembungkusnya, yang bergerak isinya, supaya tidak gemetar. */
const hoverStyle = `
    @keyframes naik-turun {
        0%, 100% { transform: translateY(0); }
        50%      { transform: translateY(-10px); }
    }
    .hover-naik:hover > * {
        animation: naik-turun 0.5s ease-in-out;
    }
    @media (prefers-reduced-motion: reduce) {
        .hover-naik:hover > * { animation: none; }
    }
`;

function Home() {
    /* State */
    const [filter, setFilter] = useState(EMPTY_FILTER); // pilihan Advanced Search
    const [sort, setSort] = useState("lowest");
    const [text, setText] = useState("");
    const [query, setQuery] = useState("");       // kata yang sedang dicari
    const [randomIds, setRandomIds] = useState([]); // urutan hasil Surprise Me
    const [open, setOpen] = useState(false);


    /* List of Object */
    const pokemons = [
    { id: 1,  number: "#0001", name: "Bulbasaur",  types: ["Grass", "Poison"], image: "pokemon/bulbasaur.png" },
    { id: 2,  number: "#0002", name: "Ivysaur",    types: ["Grass", "Poison"], image: "pokemon/ivysaur.png" },
    { id: 3,  number: "#0003", name: "Venusaur",   types: ["Grass", "Poison"], image: "pokemon/venusaur.png" },
    { id: 4,  number: "#0004", name: "Charmander", types: ["Fire"],            image: "pokemon/charmander.png" },
    { id: 5,  number: "#0005", name: "Charmeleon", types: ["Fire"],            image: "pokemon/charmeleon.png" },
    { id: 6,  number: "#0006", name: "Charizard",  types: ["Fire", "Flying"],  image: "pokemon/charizard.png" },
    { id: 7,  number: "#0007", name: "Squirtle",   types: ["Water"],           image: "pokemon/squirtle.png" },
    { id: 8,  number: "#0008", name: "Wartortle",  types: ["Water"],           image: "pokemon/wartortle.png" },
    { id: 9,  number: "#0009", name: "Blastoise",  types: ["Water"],           image: "pokemon/blastoise.png" },
    { id: 10, number: "#0010", name: "Caterpie",   types: ["Bug"],             image: "pokemon/caterpie.png" },
    { id: 11, number: "#0011", name: "Metapod",    types: ["Bug"],             image: "pokemon/metapod.png" },
    { id: 12, number: "#0012", name: "Butterfree", types: ["Bug", "Flying"],   image: "pokemon/butterfree.png" },
    ];

    const news = [
        {
            id: 1,
            image: "news/tcg-pocket.png",
            title: "Be Part of the Legend in Pokémon TCG Pocket",
            desc: <>The Pokémon TCG Pocket: <i>Legend of the Silver Ocean</i> expansion is now available.</>,
            bg: "bg-[#30a7d7] group-hover:bg-[#23809f]",
            textColor: "text-[#212121]",
        },
        {
            id: 2,
            image: "news/pokopia.png",
            title: <>Celebrate the Holidays in <i>Pokémon Pokopia</i></>,
            desc: "Take part in a festive gift exchange with the two-part Delibird’s Gift Swap event.",
            bg: "bg-[#b3290a] group-hover:bg-[#8a1f07]",
            textColor: "text-gray-300",
        },
        {
            id: 3,
            image: "news/yveltal.png",
            title: "Add a Shiny Yveltal to your Team",
            desc: <>Learn the password to claim this Legendary Pokémon in your <i>Pokémon Legends: Z-A</i> game.</>,
            bg: "bg-[#1b53ba] group-hover:bg-[#143f8d]",
            textColor: "text-[#30a7d7]",
        },
    ];

    /* Search */
    const handleSearch = (e) => {
        e.preventDefault();
        setQuery(text.trim().toLowerCase());
    };

    const filtered = pokemons.filter((pokemon) => {
        if (!matchAdvanced(pokemon, filter)) return false;
        if (query === "") return true;

        const angka = query.replace("#", "");
        if (/^\d+$/.test(angka)) return pokemon.id === Number(angka);

        return pokemon.name.toLowerCase().includes(query);
    });

    /* Sort */
    const sorted = [...filtered].sort((a, b) => {
        if (sort === "highest") return b.id - a.id;
        if (sort === "az") return a.name.localeCompare(b.name);
        if (sort === "za") return b.name.localeCompare(a.name);
        if (sort === "random") return randomIds.indexOf(a.id) - randomIds.indexOf(b.id);
        return a.id - b.id;
    });

    /* Surprise Me: acak urutan data yang ada */
    const handleSurprise = () => {
        const ids = pokemons.map((pokemon) => pokemon.id);
        for (let i = ids.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        setRandomIds(ids);
        setSort("random");
        setText("");
        setQuery("");
    };

    /* Render */
    const renderPokemon = sorted.map((pokemon) => {
        return(
            <div key={pokemon.id} className="hover-naik cursor-pointer">
                <PokemonCard id={pokemon.id} name={pokemon.name} image={pokemon.image} types={pokemon.types}/>
            </div>
        );
    });

    const renderNews = news.map((item) => {
        return(
            <div key={item.id} className="hover-naik group">
                <article className={`h-full cursor-pointer overflow-hidden rounded transition-colors duration-300 ${item.bg}`}>
                    <img
                        src={`${process.env.PUBLIC_URL}/${item.image}`}
                        alt="news"
                        className="aspect-[16/9] w-full object-cover"
                    />
                    <div className="p-5">
                        <h2 className="mb-2 text-xl leading-snug text-white">{item.title}</h2>
                        <p className={`text-base leading-tight ${item.textColor}`}>{item.desc}</p>
                    </div>
                </article>
            </div>
        );
    })

    return (
        <main
            className="mx-auto min-h-screen max-w-7xl bg-white pb-10"
            style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/bodyWhiteBg.png)` }}
        >
            <style>{hoverStyle}</style>

            <header className="px-4 md:px-24 lg:px-48">
                <h1 className="py-4 text-3xl font-light text-gray-500 mx-auto bg-white">Pokédex</h1>
            </header>

            <section className="flex flex-wrap gap-8 bg-[#313131] px-4 py-8 text-white md:px-24 lg:px-48">

                <form onSubmit={handleSearch} className="flex-1 basis-72">

                    <label htmlFor="q" className="mb-2 block text-2xl">
                        Name or Number
                    </label>

                    <div className="flex gap-3">

                        <input
                            id="q"
                            value={text}
                            onChange={(e) => {
                                setText(e.target.value);
                                // kalau dikosongkan, tampilkan semua lagi
                                if (e.target.value === "") setQuery("");
                            }}
                            className="
                                min-w-0 flex-1 rounded 
                                bg-white p-3 text-black
                                border-3 border-red-900
                            "
                        />

                        <button
                            type="submit"
                            aria-label="Cari"
                            className="cursor-pointer rounded bg-[#ee6b2f] px-4 py-2"
                        >
                            <FaSearch className="text-white" />
                        </button>

                    </div>

                    <p className="mt-2 text-sm text-gray-300">
                        Use the Advanced Search to explore Pokémon by type, weakness, Ability, and more!
                    </p>

                </form>

                <p className="flex-1 basis-72 self-start rounded bg-[#4dad5b] p-4 text-xl">
                    Search for a Pokémon by name or using its National Pokédex number.
                </p>
            </section>

            <div className="bg-[#616161] text-white">
                {/* disembunyikan, bukan dihapus, supaya pilihan tidak hilang */}
                <div className={open ? "" : "hidden"}>
                    <AdvancedSearch onSearch={setFilter} onReset={() => setFilter(EMPTY_FILTER)} />
                </div>
                <div className="flex justify-center pt-2">
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        className="w-full max-w-md cursor-pointer rounded-t-2xl bg-[#313131] py-2"
                    >
                        {open ? "Hide Advanced Search ▲" : "Show Advanced Search ▼"}
                    </button>
                </div>
            </div>

            <section className="mx-auto w-full max-w-4xl bg-white px-4">

                <section className="flex flex-wrap justify-between gap-4 py-8">
                    <button
                        onClick={handleSurprise}
                        className="w-full max-w-sm cursor-pointer rounded bg-[#30a7d7] hover:bg-[#2590ba] py-3 text-white font-semibold"
                    >
                        ↻ Surprise Me!
                    </button>
                    <label className="flex items-center gap-3">
                        <span className="text-gray-400 text-xl">Sort By</span>
                        <select 
                            value={sort} 
                            onChange={(e) => setSort(e.target.value)} 
                            className="rounded bg-[#313131] px-3 py-2 text-white"
                        >
                            {sort === "random" && <option value="random">Acak</option>}
                            <option value="lowest">Lowest Number (First)</option>
                            <option value="highest">Highest Number (First)</option>
                            <option value="az">A-Z</option>
                            <option value="za">Z-A</option>

                        </select>
                    </label>
                </section>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {renderPokemon}
                </div>

                {sorted.length === 0 && (
                    <p className="py-8 text-center text-gray-500">
                        Pokémon tidak ditemukan. Coba ubah pencarian atau filter.
                    </p>
                )}

                <button className="mx-auto mt-8 block cursor-pointer rounded bg-[#30a7d7] hover:bg-[#2590ba] px-4 py-2 text-white">
                    Load More Pokémon
                </button>

                <section className="mt-16 grid grid-cols-1 gap-4 pb-4 md:grid-cols-3">
                    {renderNews}
                </section>

            </section>

        </main>
    );
}

export default Home;