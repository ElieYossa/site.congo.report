import { Link } from "react-scroll";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white text-center py-12 px-6">

            <div className="mb-10 d-flex">
                <h2 className="text-xl font-semibold mb-4">Newsletter</h2>

                <div className="mt-4 flex justify-center">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="px-4 py-2 rounded-l-lg"
                    />
                    <button className="bg-[#356B16] px-6 py-2 rounded-r-lg">
                        Subscribe
                    </button>
                </div>
            </div>


            <div className="flex justify-center items-center mb-2">
                <img src="/assets/images/Emeya_L.png" alt="Emeya Logo" className="w-20 h-20 mr-2" />
                {/* <h1 className="text-2xl text-[#356B16] font-bold">Emeya</h1> */}
            </div>


            <div className="mb-8">
                <nav className="space-x-6">
                    <Link to="home" smooth={true} duration={500} className="hover:text-[#356B16] cursor-pointer">
                        Home
                    </Link>
                    <Link to="about" smooth={true} duration={500} className="hover:text-[#356B16] cursor-pointer">
                        About Us
                    </Link>

                    <Link to="service" smooth={true} duration={500} className="hover:text-[#356B16] cursor-pointer">
                        Service
                    </Link>

                    <Link to="product" smooth={true} duration={500} className="hover:text-[#356B16] cursor-pointer">
                        produit
                    </Link>

                    <Link to="client" smooth={true} duration={500} className="hover:text-[#356B16] cursor-pointer">
                        Testimonial
                    </Link>
                    <Link to="contact" smooth={true} duration={500} className="hover:text-[#356B16] cursor-pointer">
                        Contact Us
                    </Link>
                </nav>
            </div>


            <div className="flex justify-center space-x-4 mb-8">
                <a
                    href="#"
                    className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-[#356B16] transition"
                >
                    <img src="https://via.placeholder.com/20" alt="YouTube" className="w-5 h-5" />
                </a>
                <a
                    href="#"
                    className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-[#356B16] transition"
                >
                    <img src="https://via.placeholder.com/20" alt="Twitter" className="w-5 h-5" />
                </a>
                <a
                    href="#"
                    className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-[#356B16] transition"
                >
                    <img src="https://via.placeholder.com/20" alt="Instagram" className="w-5 h-5" />
                </a>
                <a
                    href="#"
                    className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-[#356B16] transition"
                >
                    <img src="https://via.placeholder.com/20" alt="Facebook" className="w-5 h-5" />
                </a>
            </div>


            <div className="text-gray-400 grid grid-col-3 sm:grid-col-1 lg:grid-col-1">
                <nav className="space-x-6">
                    <a href="mailto:hello@emeya.com" className="hover:text-[#356B16]">hello@emeya.com</a>
                    <a href="#" className="mb-2">838 BDGL, GOMA</a>
                    <a href="tel:+243994802444">+243 994 802 444</a>
                </nav>

            </div>
        </footer>

    );
};

export default Footer;
