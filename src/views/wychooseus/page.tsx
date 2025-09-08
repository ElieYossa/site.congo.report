const WhyChooseUs = () => {
    return (
      <section id="services" className="py-20 px-10 bg-gray-50">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Fresh choice, Fresh Experience - Why Emeya Stands Out.
          </h2>
          <p className="text-gray-500 mt-4">
            Emeya est une épicerie moderne des produits frais bio offrant une large gamme des produits frais, 
            notamment des fruits, des légumes, de la viande, du poisson.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">Freshness Guaranteed</h3>
            <p className="text-gray-500 mt-4">
              Emeya garantit des produits frais bio de la meilleure qualité.
            </p>
          </div>
          <div className="text-center bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">Personalized Shopping</h3>
            <p className="text-gray-500 mt-4">
              Une expérience d'achat adaptée à vos besoins uniques.
            </p>
          </div>
          <div className="text-center bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800">Best Service</h3>
            <p className="text-gray-500 mt-4">
              Un service client exceptionnel pour chaque commande.
            </p>
          </div>
        </div>
      </section>
    );
  };
  
  export default WhyChooseUs;
  