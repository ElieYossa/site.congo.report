const WhyEmeya = () => {
    return (
        <section className="py-16 lg:py-20 px-6 lg:px-20 bg-white">
            <div className=" mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Colonne gauche - Cartes */}
                <div className="space-y-6">
                    {/* Carte 1 */}
                    <div className="bg-gray-50 rounded-lg shadow-sm p-6 flex items-start space-x-4">
                        <div className="text-[#356B16] text-2xl flex-shrink-0">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-8 h-8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">
                                Freshness Guaranteed
                            </h3>
                            <p className="text-gray-600 mt-2">
                                Emeya est une épicerie moderne des produits frais bio offrant une large gamme de
                                produits frais, notamment des fruits, des légumes, de la viande, du poisson
                            </p>
                        </div>
                    </div>

                    {/* Carte 2 */}
                    <div className="bg-gray-50 rounded-lg shadow-sm p-6 flex items-start space-x-4">
                        <div className="text-[#356B16] text-2xl flex-shrink-0">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-8 h-8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">
                                Personalized Shopping
                            </h3>
                            <p className="text-gray-600 mt-2">
                                Emeya est une épicerie moderne des produits frais bio offrant une large gamme de
                                produits frais, notamment des fruits, des légumes, de la viande, du poisson
                            </p>
                        </div>
                    </div>

                    {/* Carte 3 */}
                    <div className="bg-gray-50 rounded-lg shadow-sm p-6 flex items-start space-x-4">
                        <div className="text-[#356B16] text-2xl flex-shrink-0">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-8 h-8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-800">Best Service</h3>
                            <p className="text-gray-600 mt-2">
                                Emeya est une épicerie moderne des produits frais bio offrant une large gamme de
                                produits frais, notamment des fruits, des légumes, de la viande, du poisson
                            </p>
                        </div>
                    </div>
                </div>

                {/* Colonne droite - Texte & Bouton */}
                <div className="space-y-6">
                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                        <span className="inline-block bg-gray-900 text-white px-3 py-1 rounded-md">
                            Fresh choice,
                        </span>{" "}
                        Fresh Experience - Why Emeya Stands Out.
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Emeya est une épicerie moderne des produits frais bio offrant une large gamme de
                        produits frais, notamment des fruits, des légumes, de la viande, du poisson, des
                        produits laitiers et des produits de boulangerie. Les produits sont cultivés ou élevés
                        de manière biologique, c'est-à-dire sans pesticides, engrais chimiques ou OGM.
                    </p>
                    <button className="bg-[#356B16] text-white font-semibold py-3 px-6 rounded-lg shadow hover:bg-green-700 transition">
                        Discover More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default WhyEmeya;
