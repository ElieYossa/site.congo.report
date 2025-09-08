const Banner = () => {
    return (
        <section className="py-18 lg:py-20 px-6 lg:px-8 mx-auto  sm:px-6 ">
            <div className="mrelative font-sans">
                {/* Titre principal */}
                <section className="text-center py-12">
                    <h1 className="text-2xl sm:text-1xl md:text-4xl font-bold text-gray-800 leading-snug">
                        <span className="whitespace-nowrap ">
                            Elevate Your{" "}
                            <span className="bg-gray-900 text-white px-2 py-1 rounded">
                                Vegetable
                            </span>{" "}
                            Experience
                        </span>
                        <br />
                        <span className="text-xl sm:text-2xl">With Emeya</span>
                    </h1>
                    <button className="mt-6 bg-[#356B16] text-white font-semibold px-8 py-3 rounded-full hover:bg-green-700">
                        Shop Now
                    </button>
                </section>

                {/* Contenu principal */}
                <div className="relative py-20">
                    {/* Image du sac avec légumes */}
                    <img
                        src="https://via.placeholder.com/400x400"
                        alt="Bag of Vegetables"
                        className="mx-auto w-80"
                    />

                    {/* Carte en haut à gauche */}
                    <div className="absolute top-44 left-[250px] bg-white shadow-lg rounded-lg p-4 text-center">

                        <h3 className="font-semibold text-lg">100% Fresh</h3>
                        <p className="text-sm text-gray-500">Quality Maintain</p>
                    </div>

                    {/* Carte en haut à droite */}
                    <div className="absolute top-6 right-8 bg-white shadow-lg rounded-lg p-4 text-center">

                        <h3 className="font-semibold text-lg">+12k Happy</h3>
                        <p className="text-sm text-gray-500">Quality Maintain</p>
                    </div>

                    {/* Carte en bas à gauche */}
                    <div className="absolute bottom-12 left-12 bg-white shadow-lg rounded-lg p-4 text-center">
                        <div className="bg-green-100 rounded-full p-4 mx-auto w-16 h-16 flex items-center justify-center mb-4">
                            <img
                                src="https://via.placeholder.com/50"
                                alt="Fast Delivery Icon"
                                className="w-8 h-8"
                            />
                        </div>
                        <h3 className="font-semibold text-lg">Fast Delivery</h3>
                        <p className="text-sm text-gray-500">Low cost for any delivery</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
