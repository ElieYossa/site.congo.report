const Testimonials = () => {
    return (
        <section className="py-15 px-6 lg:px-20 bg-white">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                    Customers <span className="font-extrabold"><span className="bg-gray-900 text-white px-2 py-1 rounded">Speak,</span> Emeya Listens.</span>
                </h2>
                <p className="text-gray-600 text-lg mb-10">
                    Emeya est une épicerie moderne des produits bio offrant une large gamme de produits frais, notamment des fruits.
                </p>

                {/* Section des témoignages */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Témoignage 1 */}
                    <div className="border rounded-lg p-6 shadow-lg flex flex-col items-center transition-transform duration-300 hover:scale-105">
                        <img
                            src="/assets/images/user1.png" // Remplacez par le chemin de l'image
                            alt="Aurel Mukasa"
                            className="w-16 h-16 rounded-full mb-4"
                        />
                        <h3 className="font-semibold text-lg">Aurel Mukasa</h3>
                        <p className="text-gray-500 mb-2">Client satisfait</p>
                        <p className="text-gray-600 text-center">
                            Emeya est une épicerie moderne qui offre une qualité exceptionnelle.
                        </p>
                    </div>

                    {/* Témoignage 2 */}
                    <div className="border rounded-lg p-6 shadow-lg flex flex-col items-center transition-transform duration-300 hover:scale-105">
                        <img
                            src="/assets/images/user2.png" // Remplacez par le chemin de l'image
                            alt="Elsa M."
                            className="w-16 h-16 rounded-full mb-4"
                        />
                        <h3 className="font-semibold text-lg">Elsa M.</h3>
                        <p className="text-gray-500 mb-2">Client satisfaite</p>
                        <p className="text-gray-600 text-center">
                            J'adore faire mes courses chez Emeya! Ils ont toujours des produits frais et délicieux.
                        </p>
                    </div>

                    {/* Témoignage 3 */}
                    <div className="border rounded-lg p-6 shadow-lg flex flex-col items-center transition-transform duration-300 hover:scale-105">
                        <img
                            src="/assets/images/user3.png" // Remplacez par le chemin de l'image
                            alt="Gabriella M."
                            className="w-16 h-16 rounded-full mb-4"
                        />
                        <h3 className="font-semibold text-lg">Gabriella M.</h3>
                        <p className="text-gray-500 mb-2">Client satisfait</p>
                        <p className="text-gray-600 text-center">
                            Une expérience d'achat incroyable! Je recommande vivement Emeya.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mt-6 flex justify-center space-x-4">
                <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
                    ◀
                </button>
                <button className="p-2 bg-[#356B16] text-white rounded-full hover:bg-green-600">
                    ▶
                </button>
            </div>
        </section>
    );
};

export default Testimonials;