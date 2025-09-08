const AboutUs = () => {
    return (
        <section id="about" className="relative bg-white py-16 lg:py-20 px-6 lg:px-20">

            <div className=" mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 sm:grid-cols-2 items-center gap-10">
                    {/* Section gauche (texte) */}
                    <div className="space-y-6">
                        {/* Titre principal */}
                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                            L'épicerie des saveurs{" "}
                            <span className="inline-block bg-gray-900 text-white px-3 py-1 rounded-md">
                                authentiques
                            </span>
                        </h2>
                        {/* Paragraphe descriptif */}

                        <p className="text-gray-600 text-lg leading-relaxed max-w-prose">
                            Emeya est une épicerie moderne proposant des produits frais bio : fruits,
                            légumes, viande, poisson, produits laitiers et de boulangerie. Nos produits
                            sont issus d’une agriculture respectueuse, sans pesticides ni OGM.
                        </p>
                        {/* Statistiques */}
                        <div className="flex flex-col sm:flex-row justify-start space-y-5 sm:space-y-0 sm:space-x-10">
                            <div className="text-center">
                                <h3 className="text-3xl lg:text-4xl font-extrabold text-[#356B16]">50+</h3>
                                <p className="text-gray-500 mt-2">Variétés de produits</p>
                            </div>
                            <div className="text-center">
                                <h3 className="text-3xl lg:text-4xl font-extrabold text-[#356B16]">150+</h3>
                                <p className="text-gray-500 mt-2">Commandes / semaine</p>
                            </div>
                            <div className="text-center">
                                <h3 className="text-3xl lg:text-4xl font-extrabold text-[#356B16]">350+</h3>
                                <p className="text-gray-500 mt-2">Clients satisfaits</p>
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-0 right-0  lg:w-[45%] sm:w-[30%]   lg:h-[400px] bg-[#356B16] rounded-bl-full rounded-tl-full flex items-center justify-center">
                        <img
                            src="/assets/images/fruit.png"
                            alt="Panier de légumes"
                            className=" md:ml-[-80%] sm:ml-[-70%] lg:ml-[-80%] w-[70%] lg:w-[60%] h-auto"
                        />

                    </div>
                </div>
                <div>

                </div>
            </div>

        </section>
    );
};

export default AboutUs;