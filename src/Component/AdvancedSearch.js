import { useState } from "react";
import { FaSearch, FaPaw } from "react-icons/fa";

/* Warna tiap tipe. Dua warna = tombol terbelah atas-bawah. */
const TYPES = {
    kiri: [
        ["Normal", "#a4acaf", "#212121"], ["Grass", "#9bcc50", "#212121"],
        ["Fire", "#fd7d24"], ["Water", "#4592c4"],
        ["Electric", "#eed535", "#212121"], ["Bug", "#729f3f"],
        ["Flying", "linear-gradient(#3dc7ef 50%, #bdb9b8 50%)", "#212121"],
        ["Rock", "#a38c21"], ["Poison", "#b97fc9"],
    ],
    kanan: [
        ["Ground", "linear-gradient(#f7de3f 50%, #ab9842 50%)", "#212121"],
        ["Ice", "#51c4e7", "#212121"], ["Fighting", "#d56723"],
        ["Psychic", "#f366b9"], ["Ghost", "#7b62a3"],
        ["Dragon", "linear-gradient(#53a4cf 50%, #f16e57 50%)"],
        ["Dark", "#707070"], ["Steel", "#9eb7b8", "#212121"],
        ["Fairy", "#fdb9e9", "#212121"],
    ],
};

/* Efektivitas serangan terhadap tipe yang bertahan.
   Tambahkan tipe di sini kalau menambah Pokémon dengan tipe baru. */
const CHART = {
    Grass:  { weak: ["Fire", "Ice", "Poison", "Flying", "Bug"], resist: ["Water", "Electric", "Grass", "Ground"] },
    Poison: { weak: ["Ground", "Psychic"], resist: ["Grass", "Fighting", "Poison", "Bug", "Fairy"] },
    Fire:   { weak: ["Water", "Ground", "Rock"], resist: ["Fire", "Grass", "Ice", "Bug", "Steel", "Fairy"] },
    Water:  { weak: ["Electric", "Grass"], resist: ["Fire", "Water", "Ice", "Steel"] },
    Bug:    { weak: ["Fire", "Flying", "Rock"], resist: ["Grass", "Fighting", "Ground"] },
    Flying: { weak: ["Electric", "Ice", "Rock"], resist: ["Grass", "Fighting", "Bug"], immune: ["Ground"] },
};

/* id: [tinggi (m), berat (kg), ability] */
const DETAIL = {
    1: [0.7, 6.9, ["Overgrow", "Chlorophyll"]],
    2: [1.0, 13, ["Overgrow", "Chlorophyll"]],
    3: [2.0, 100, ["Overgrow", "Chlorophyll"]],
    4: [0.6, 8.5, ["Blaze", "Solar Power"]],
    5: [1.1, 19, ["Blaze", "Solar Power"]],
    6: [1.7, 90.5, ["Blaze", "Solar Power"]],
    7: [0.5, 9, ["Torrent", "Rain Dish"]],
    8: [1.0, 22.5, ["Torrent", "Rain Dish"]],
    9: [1.6, 85.5, ["Torrent", "Rain Dish"]],
    10: [0.3, 2.9, ["Shield Dust", "Run Away"]],
    11: [0.7, 9.9, ["Shed Skin"]],
    12: [1.1, 32, ["Compound Eyes", "Tinted Lens"]],
};

const ABILITIES = [...new Set(Object.values(DETAIL).flatMap((d) => d[2]))].sort();

export const EMPTY_FILTER = {
    types: [], weak: [], ability: "", height: "", weight: "", min: 1, max: 1025,
};

const isWeakTo = (types, attack) =>
    types.reduce((total, t) => {
        const c = CHART[t];
        if (!c) return total;
        if (c.immune?.includes(attack)) return 0;
        if (c.weak.includes(attack)) return total * 2;
        if (c.resist.includes(attack)) return total / 2;
        return total;
    }, 1) > 1;

const size = (value, low, high) => (value < low ? "s" : value < high ? "m" : "l");

export function matchAdvanced(pokemon, f) {
    const [height, weight, abilities] = DETAIL[pokemon.id] || [0, 0, []];
    return (
        f.types.every((t) => pokemon.types.includes(t)) &&
        f.weak.every((t) => isWeakTo(pokemon.types, t)) &&
        (!f.ability || abilities.includes(f.ability)) &&
        (!f.height || size(height, 1, 2) === f.height) &&
        (!f.weight || size(weight, 10, 50) === f.weight) &&
        pokemon.id >= (Number(f.min) || 1) &&
        pokemon.id <= (Number(f.max) || 1025)
    );
}

/* Ikon berat: tumpukan bola 2, 3, atau 4 baris */
const Balls = ({ rows }) => (
    <span className="flex flex-col items-center">
        {Array.from({ length: rows }, (_, i) => (
            <span key={i} className="flex">
                {Array.from({ length: i + 1 }, (_, j) => (
                    <span key={j} className="h-2.5 w-2.5 rounded-full bg-[#313131]" />
                ))}
            </span>
        ))}
    </span>
);

const box = (active) =>
    `flex h-20 cursor-pointer items-center justify-center rounded-lg text-[#313131] ${
        active ? "bg-[#ee6b2f] ring-4 ring-white" : "bg-[#f2f2f2]"
    }`;

function AdvancedSearch({ onSearch, onReset }) {
    const [f, setF] = useState(EMPTY_FILTER);
    const set = (key, value) => setF((old) => ({ ...old, [key]: value }));

    const toggle = (key, name) =>
        set(key, f[key].includes(name) ? f[key].filter((n) => n !== name) : [...f[key], name]);

    const circle = (key, label, name) => (
        <button
            type="button"
            onClick={() => toggle(key, name)}
            aria-pressed={f[key].includes(name)}
            aria-label={`${label === "T" ? "Type" : "Weakness"} ${name}`}
            className={`h-7 w-7 shrink-0 cursor-pointer rounded-full text-sm font-bold ${
                f[key].includes(name) ? "bg-[#ee6b2f] text-white" : "bg-[#f2f2f2] text-[#313131]"
            }`}
        >
            {label}
        </button>
    );

    const sizeButtons = (key, title, icons) => (
        <div>
            <h2 className="mb-3 text-2xl">{title}</h2>
            <div className="grid grid-cols-3 gap-6">
                {["s", "m", "l"].map((v, i) => (
                    <button
                        key={v}
                        type="button"
                        onClick={() => set(key, f[key] === v ? "" : v)}
                        aria-pressed={f[key] === v}
                        aria-label={`${title} ${["kecil", "sedang", "besar"][i]}`}
                        className={box(f[key] === v)}
                    >
                        {icons[i]}
                    </button>
                ))}
            </div>
        </div>
    );

    return (
        <form
            onSubmit={(e) => { e.preventDefault(); onSearch(f); }}
            className="mx-auto grid w-full max-w-4xl gap-x-12 gap-y-6 px-4 py-8 md:grid-cols-[3fr_2fr]"
        >
            <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-2xl">Type & Weakness</h2>
                    <p className="text-sm"><b>T</b> = Type <b>W</b> = Weakness</p>
                </div>
                <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {Object.entries(TYPES).map(([side, list]) => (
                        <div key={side} className="flex flex-col gap-2">
                            {list.map(([name, bg, color = "#fff"]) => (
                                <div key={name} className="flex items-center gap-3">
                                    <span
                                        style={{ background: bg, color }}
                                        className="flex-1 rounded border-2 border-gray-400 py-0.5 text-center"
                                    >
                                        {name}
                                    </span>
                                    {circle("types", "T", name)}
                                    {circle("weak", "W", name)}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-5">
                <label>
                    <span className="mb-3 block text-2xl">Ability</span>
                    <select
                        value={f.ability}
                        onChange={(e) => set("ability", e.target.value)}
                        className="w-full rounded bg-[#313131] px-3 py-2"
                    >
                        <option value="">All</option>
                        {ABILITIES.map((a) => <option key={a}>{a}</option>)}
                    </select>
                </label>
                {sizeButtons("height", "Height", [
                    <FaPaw size={20} />, <FaPaw size={34} />, <FaPaw size={50} />,
                ])}
                {sizeButtons("weight", "Weight", [
                    <Balls rows={2} />, <Balls rows={3} />, <Balls rows={4} />,
                ])}
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <h2 className="mr-auto text-2xl">Number Range</h2>
                {["min", "max"].map((key, i) => (
                    <div key={key} className="flex items-center gap-3">
                        {i === 1 && <span>-</span>}
                        <input
                            type="number"
                            min="1"
                            max="1025"
                            value={f[key]}
                            onChange={(e) => set(key, e.target.value)}
                            aria-label={key === "min" ? "Nomor awal" : "Nomor akhir"}
                            className="w-20 rounded bg-white p-2 text-black"
                        />
                    </div>
                ))}
            </div>

            <div className="flex items-end justify-end gap-3">
                <button
                    type="button"
                    onClick={() => { setF(EMPTY_FILTER); onReset(); }}
                    className="cursor-pointer rounded bg-[#a4a4a4] px-6 py-3 font-semibold"
                >
                    Reset
                </button>
                <button type="submit" className="flex cursor-pointer items-center gap-2 rounded bg-[#ee6b2f] px-6 py-3 font-semibold">
                    <FaSearch /> Search
                </button>
            </div>
        </form>
    );
}

export default AdvancedSearch;