
const products = [
  { id: 1, name: "Fresh Banana", image: "/banana.png" },
  { id: 2, name: "Best Service", image: "/strawberry.png" },
  { id: 3, name: "Best Service", image: "/avocado.png" },
  { id: 4, name: "Best Service", image: "/pineapple.png" },
];

const Products = () => {
  return (
    <section className="relative bg-white py-16 lg:py-20 px-6 lg:px-20">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Dive Into Emeya's{" "}
          <span className="bg-gray-900 text-white px-2 py-1 rounded">
            Diverse
          </span>{" "}
          Product Selection.
        </h2>
        <p className="mt-4 text-gray-600">
          Emeya est une épicerie moderne des produits frais bio offrant une
          large gamme de produits frais, notamment des fruits.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between p-6 bg-gray-100 rounded-lg shadow"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {product.name}
              </h3>
              <p className="text-sm text-gray-600">
                Emeya est une épicerie moderne des produits.
              </p>
              <button className="mt-3 px-4 py-2 border border-[#356B16] text-[#356B16] rounded hover:bg-[#356B16] hover:text-white transition">
                Shop Now
              </button>
            </div>
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 object-contain"
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center space-x-4">
        <button className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
          ◀
        </button>
        <button className="p-2 bg-[#356B16] text-white rounded-full hover:bg-[#356B16]">
          ▶
        </button>
      </div>
    </section>
  );
};

export default Products;
