const typeColors = {
    Grass: "bg-[#9bcc50] text-black",
    Poison: "bg-[#b97fc9] text-white",
    Fire: "bg-[#fd7d24] text-white",
    Water: "bg-[#4592c4] text-white",
    Bug: "bg-[#729f3f] text-white",
    Flying: "bg-[linear-gradient(to_bottom,#3dc7ef_50%,#bdb9b8_50%)] text-black",
};

function PokemonCard({ id, name, image, types }) {
    return (
        <div>
            <div className="rounded bg-[#f2f2f2] p-3">
                <img src={`${process.env.PUBLIC_URL}/${image}`} alt={name} className="w-full" />
            </div>

            <div className="px-3 py-2">
                <small className="text-gray-500">#{String(id).padStart(4, "0")}</small>
                <h3 className="text-lg font-semibold text-black">{name}</h3>

                <div className="mt-1 flex gap-1">
                    {types.map((type) => (
                        <span key={type} className={`flex-1 rounded py-0.5 text-center text-xs ${typeColors[type]}`}>
                            {type}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default PokemonCard;