const FreshStartSection = () => {
    return (
        <section className="relative md:m-20 sm:m-full sm:mb-20 lg:m-20 bg-[#356B16] py-20 px-6 lg:px-20 rounded-xl">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center">
                {/* Contenu texte */}
                <div className="text-white space-y-4 lg:w-1/2">
                    <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                        Your Fresh <span className="font-extrabold">Start.</span>
                    </h2>
                    <p className="text-lg leading-relaxed">
                        Emeya est une épicerie moderne des produits frais bio offrant une large gamme de produits frais, notamment des fruits, des légumes, de la viande, du poisson.
                    </p>
                    <a href="#read-more" className="inline-block mt-4 bg-white text-green-600 px-4 py-2 rounded-md font-semibold">
                        Read More
                    </a>
                </div>
                {/* Image à droite */}
                <div className="lg:w-1/2 flex justify-center mt-10 lg:mt-0">
                    <img
                        src="/assets/images/fruit.png" // Remplacez par le chemin de votre image
                        alt="Sac de légumes"
                        className="w-full max-w-md h-auto"
                    />
                </div>
            </div>
        </section>
    );
};

export default FreshStartSection;