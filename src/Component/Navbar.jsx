import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { FaUser, FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = (props) => {
    const [open, setOpen] = useState(false);
    const { cartCount } = useContext(CartContext);

    return (
        <>
            <nav className="w-full px-4 md:px-20 py-3 bg-[#f6efe9] ">
                <div className=" max-w-[1440px] mx-auto flex items-center justify-between">

                    <img src="/tant-logo.png" alt="logo" className="w-32" />

                    <ul className="hidden md:flex items-center gap-8 font-medium">
                        <li > <Link to="/" className="hover:text-orange-400 cursor-pointer"> Home</Link></li>
                        <li > <Link to="/About" className="hover:text-orange-400 cursor-pointer">About </Link></li>
                        <li > <Link to="/Product" className="hover:text-orange-400 cursor-pointer"> Product</Link></li>
                        <li ><Link to="/Contact" className="hover:text-orange-400 cursor-pointer">Contact </Link></li>
                    </ul>


                    <div className="flex items-center gap-4 text-lg">
                        <Link to="/cart" className="relative">
                            <FaShoppingCart />
                            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-1 rounded-full">
                                {cartCount}
                            </span>
                        </Link>
                        <FaUser className="cursor-pointer hover:text-orange-400" />

                        <button
                            onClick={() => setOpen(!open)}
                            className="md:hidden"
                        >
                            {open ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>


                {open && (
                    <ul className="md:hidden mt-4 flex flex-col gap-4 font-medium bg-white shadow rounded-lg p-4">
                        <li > <Link to="/" className="hover:text-orange-400 cursor-pointer"> Home</Link></li>
                        <li > <Link to="/About" className="hover:text-orange-400 cursor-pointer">About </Link></li>
                        <li > <Link to="/Product" className="hover:text-orange-400 cursor-pointer"> Product</Link></li>
                        <li ><Link to="/Contact" className="hover:text-orange-400 cursor-pointer">Contact </Link></li>
                    </ul>
                )}
            </nav>
            {props.children}
            <footer className="bg-gray-900 text-gray-300">
                <div className="max-w-[1440px] mx-auto flex flex-col items-center justify-center py-10 px-4">

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 w-full text-center md:text-left">

                        <div className="flex flex-col items-center md:items-start">
                            <img src="/tant-logo.png" alt="logo" className="w-50 mb-4" />
                            <p className="text-sm leading-relaxed max-w-xs">
                                Premium handloom & embroidery products crafted with tradition and modern design.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                            <ul className="space-y-2">
                                <li > <Link to="/" className="hover:text-orange-400 cursor-pointer"> Home</Link></li>
                                <li > <Link to="/About" className="hover:text-orange-400 cursor-pointer">About </Link></li>
                                <li > <Link to="/Product" className="hover:text-orange-400 cursor-pointer"> Product</Link></li>
                                <li ><Link to="/Contact" className="hover:text-orange-400 cursor-pointer">Contact </Link></li>
                            </ul>
                        </div>


                        <div>
                            <h3 className="text-white font-semibold mb-4">Support</h3>
                            <ul className="space-y-2">
                                <li className="hover:text-orange-400 cursor-pointer">FAQ</li>
                                <li className="hover:text-orange-400 cursor-pointer">Shipping</li>
                                <li className="hover:text-orange-400 cursor-pointer">Returns</li>
                                <li className="hover:text-orange-400 cursor-pointer">Privacy Policy</li>
                            </ul>
                        </div>


                        <div className="flex flex-col items-center md:items-start">
                            <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                            <div className="flex gap-4 text-lg justify-center md:justify-start">
                                <FaFacebookF className="cursor-pointer hover:text-orange-400" />
                                <FaInstagram className="cursor-pointer hover:text-orange-400" />
                                <FaTwitter className="cursor-pointer hover:text-orange-400" />
                                <FaLinkedinIn className="cursor-pointer hover:text-orange-400" />
                            </div>
                        </div>

                    </div>


                    <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm w-full">
                        © {new Date().getFullYear()} Tant Store. All rights reserved.
                    </div>

                </div>
            </footer>


        </>
    );
};

export default Navbar;
