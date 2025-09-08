

const HomePage = () => {
  return (
    <div className="font-sans">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-screen-2xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src="/logo.png" alt="Emeya Logo" className="w-8 h-8" />
            <span className="text-xl font-bold">Emeya</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-600 hover:text-green-500">
              Home
            </a>
            <a href="#about" className="text-gray-600 hover:text-green-500">
              About Us
            </a>
            <a href="#services" className="text-gray-600 hover:text-green-500">
              Our Services
            </a>
          </nav>

          {/* Search/Icons */}
          <div className="hidden md:block">
            <button className="text-gray-600 hover:text-green-500">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="text-center bg-white py-12">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Elevate Your{" "}
          <span className="text-green-500 underline">Vegetable</span> Experience
          With Emeya
        </h1>
        <button className="mt-6 px-8 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600">
          Shop Now
        </button>
      </section>

      {/* Features Section */}
      <section className="flex flex-wrap justify-center gap-8 py-12 bg-gray-50">
        <FeatureCard
          icon="🌱"
          title="100% Fresh"
          description="Always fresh vegetables."
        />
        <FeatureCard
          icon="🚚"
          title="Fast Delivery"
          description="Low-cost & speedy delivery."
        />
        <FeatureCard
          icon="😊"
          title="12k+ Happy Customers"
          description="Loved by our customers."
        />
      </section>

      {/* Authenticity Section */}
      <section className="py-12 px-6 bg-green-100">
        <div className="text-center">
          <h2 className="text-3xl font-bold">
            L'épicerie des saveurs authentiques
          </h2>
          <p className="mt-4 text-gray-600">
            Emeya est une épicerie moderne des produits frais.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <StatCard number="50+" label="Variétés de produits" />
          <StatCard number="150+" label="Commandes/jour" />
          <StatCard number="350+" label="Clients" />
        </div>
      </section>

      {/* Product Section */}
      <section className="py-12 bg-gray-50">
        <h2 className="text-center text-3xl font-bold">
          Dive Into Emeya's Product Selection
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <ProductCard name="Fresh Banana" price="Shop Now" />
          <ProductCard name="Avocado" price="Shop Now" />
          <ProductCard name="Pineapple" price="Shop Now" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold">Customers Speak, Emeya Listens</h2>
          <p className="mt-4 text-gray-600">
            Emeya est une épicerie moderne des produits frais.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6">
          <TestimonialCard
            name="Aurel Mukasa"
            role="Customer"
            review="Amazing fresh products!"
          />
          <TestimonialCard
            name="Elsa M."
            role="Chef"
            review="The best grocery experience."
          />
          <TestimonialCard
            name="Gabriella M."
            role="Home Cook"
            review="Affordable and fresh!"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="text-center">
          <p className="text-lg">Subscribe to our Newsletter</p>
          <div className="mt-4 flex justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-lg"
            />
            <button className="bg-green-500 px-6 py-2 rounded-r-lg">
              Subscribe
            </button>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-400">
          &copy; 2025 Emeya. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

// Components
const FeatureCard = ({ icon, title, description }:any) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-64">
    <div className="text-3xl">{icon}</div>
    <h3 className="text-xl font-bold mt-4">{title}</h3>
    <p className="text-gray-600 mt-2">{description}</p>
  </div>
);

const StatCard = ({ number, label }:any) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-48 text-center">
    <h3 className="text-2xl font-bold">{number}</h3>
    <p className="text-gray-600 mt-2">{label}</p>
  </div>
);

const ProductCard = ({ name, price }:any) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-64">
    <img src="/path/to/image.jpg" alt={name} className="w-full rounded-t-lg" />
    <h3 className="text-xl font-bold mt-4">{name}</h3>
    <button className="mt-4 px-6 py-2 bg-green-500 text-white rounded-lg">
      {price}
    </button>
  </div>
);

const TestimonialCard = ({ name, role, review }:any) => (
  <div className="bg-white shadow-lg rounded-lg p-6 w-64">
    <h3 className="text-xl font-bold">{name}</h3>
    <p className="text-sm text-gray-600">{role}</p>
    <p className="mt-4">{review}</p>
  </div>
);

export default HomePage;
