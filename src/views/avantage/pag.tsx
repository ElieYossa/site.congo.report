const advantages = [
    {
        id: 1,
        title: "Best Service",
        description:
            "Emeya est une épicerie moderne des produits frais bio offrant une large gamme de produits frais, notamment des fruits, des légumes, de la viande, du poisson.",
    },
    {
        id: 2,
        title: "Best Service",
        description:
            "Emeya est une épicerie moderne des produits frais bio offrant une large gamme de produits frais, notamment des fruits, des légumes, de la viande, du poisson.",
    },
    {
        id: 3,
        title: "Best Service",
        description:
            "Emeya est une épicerie moderne des produits frais bio offrant une large gamme de produits frais, notamment des fruits, des légumes, de la viande, du poisson.",
    },
    {
        id: 4,
        title: "Best Service",
        description:
            "Emeya est une épicerie moderne des produits frais bio offrant une large gamme de produits frais, notamment des fruits, des légumes, de la viande, du poisson.",
    },
];

const AdvantagesSection = () => {
    return (
        <section className="relative bg-white py-16 lg:py-20 px-6 lg:px-20">
            {/* Titre */}
            <div>
                <div className="text-left mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Explore Emeya's{" "} <br />
                        <span className="bg-gray-900 text-white px-2 py-1 rounded">
                            Avantages
                        </span>
                    </h2>
                </div>

                <div className="mt-8 text-left max-w-md ml-auto">
                    <p className="text-gray-600">
                        des produits laitiers et des produits de boulangerie. Les produits
                        sont cultivés ou élevés de
                    </p>
                    <button className="mt-3 px-4 py-2 border border-[#356B16] text-[#356B16] rounded hover:bg-[#356B16] hover:text-white transition">
                        Read More
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {advantages.map((advantage) => (
                    <div key={advantage.id} className="flex items-start space-x-4">
                        {/* Icône verte */}
                        <div className="w-10 h-10 flex items-center justify-center bg-green-100 rounded-full">
                            <span className="text-[#356B16] text-lg font-bold">✔</span>
                        </div>

                        {/* Texte */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                {advantage.title}
                            </h3>
                            <p className="text-sm text-gray-600">{advantage.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bloc de texte à droite */}

        </section>
    );
};

export default AdvantagesSection;
