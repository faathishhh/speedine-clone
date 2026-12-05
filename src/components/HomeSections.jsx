
import React from "react";
import { Link } from "react-router-dom";

import {
    ArrowRight,
    Play,
    Phone,
    Mail,
    MapPin,
    ShoppingCart,
    Star
} from "lucide-react";

const HomeSections = () => {

    
    return (
        <>




            {/* ========================================
    FAST MOVING PRODUCTS
======================================== */}

            




            <section className="relative w-full h-[350px] md:h-[500px] overflow-hidden group cursor-pointer">


                <img
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1600"
                    alt="Delicious food"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />


                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-all duration-700" />


                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-5">


                    <button
                        type="button"
                        aria-label="Play recipe video"
                        className="w-20 h-20 rounded-full bg-white text-[#7d1e32] flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300"
                    >
                        <Play size={32} fill="currentColor" />
                    </button>


                    <div className="mt-7 opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700">

                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            10 Minutes Recipe For You
                        </h2>

                        <p className="text-white text-sm md:text-lg mt-4 max-w-2xl mx-auto leading-7">
                            Make your own delicious food items with our authentic
                            spices and easy recipes. Bring happiness and amazing
                            flavours to every meal!
                        </p>

                    </div>

                </div>

            </section>




            <section className="bg-white py-16 md:py-20 px-4 md:px-8">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">


                    <div className="md:pr-8">

                        <p className="text-[#9b263b] uppercase tracking-[3px] text-sm font-semibold">
                            About speeDine
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-[#4b1724] mt-4 leading-tight">
                            A Little Spice Makes Every Meal Special
                        </h2>

                        <p className="text-gray-600 leading-8 mt-6">
                            At speeDine, we believe that great food begins
                            with great ingredients. Our collection brings
                            together delicious flavours and carefully
                            selected spices to make every cooking experience
                            special.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            Discover the joy of cooking with authentic
                            flavours and make every meal memorable.
                        </p>

                        <Link
                            to="/about"
                            className="inline-flex items-center gap-3 bg-[#7d1e32] text-white px-8 py-3 rounded-full mt-8 hover:bg-[#a32c45] transition"
                        >
                            Learn More
                            <ArrowRight size={18} />
                        </Link>

                    </div>


                    <div className="grid grid-cols-2 gap-4">

                        <div className="overflow-hidden rounded-2xl h-48 md:h-60">
                            <img
                                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600"
                                alt="Traditional spices"
                                className="w-full h-full object-cover hover:scale-110 transition duration-500"
                            />
                        </div>

                        <div className="overflow-hidden rounded-2xl h-48 md:h-60">
                            <img
                                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600"
                                alt="Delicious food"
                                className="w-full h-full object-cover hover:scale-110 transition duration-500"
                            />
                        </div>

                        <div className="overflow-hidden rounded-2xl h-48 md:h-60">
                            <img
                                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
                                alt="Freshly prepared food"
                                className="w-full h-full object-cover hover:scale-110 transition duration-500"
                            />
                        </div>

                        <div className="overflow-hidden rounded-2xl h-48 md:h-60">
                            <img
                                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600"
                                alt="Healthy food"
                                className="w-full h-full object-cover hover:scale-110 transition duration-500"
                            />
                        </div>

                    </div>

                </div>

            </section>



            <footer
                className="relative overflow-hidden text-white px-5 md:px-10 pt-10 pb-5"
                style={{
                    backgroundColor: "#590b0b",
                    backgroundImage: `
            radial-gradient(circle at 10% 20%, transparent 0 25px, rgba(190,130,50,0.12) 26px 27px, transparent 28px),
            radial-gradient(circle at 80% 70%, transparent 0 35px, rgba(190,130,50,0.10) 36px 37px, transparent 38px)
        `
                }}
            >

                <div className="max-w-7xl mx-auto relative z-10">


                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 pb-8">


                        <div>

                            <h3 className="text-xl font-bold mb-5">
                                Quick Links
                            </h3>

                            <ul className="space-y-2 text-lg">

                                <li>
                                    <Link to="/" className="hover:text-[#e6b879] transition">
                                        Home
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/about" className="hover:text-[#e6b879] transition">
                                        About
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/products" className="hover:text-[#e6b879] transition">
                                        Products
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/contact" className="hover:text-[#e6b879] transition">
                                        Contact
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/account" className="hover:text-[#e6b879] transition">
                                        Account
                                    </Link>
                                </li>

                            </ul>

                        </div>



                        <div>

                            <h3 className="text-xl font-bold mb-5">
                                Address
                            </h3>

                            <div className="space-y-2 text-lg">

                                <p className="font-semibold">
                                    SpeeDine
                                </p>

                                <p>
                                    Malappuram,
                                </p>

                                <p>
                                    Kerala 673633 India
                                </p>

                                <a
                                    href="tel:+918136897787"
                                    className="block hover:text-[#e6b879] transition"
                                >
                                    +91 81368 97787
                                </a>

                                <a
                                    href="mailto:speedline.in@gmail.com"
                                    className="block hover:text-[#e6b879] transition"
                                >
                                    speedline.in@gmail.com
                                </a>

                            </div>

                        </div>



                        <div>

                            <h3 className="text-xl font-bold mb-5">
                                Follow Us
                            </h3>

                            <div className="flex flex-wrap items-center gap-3">


                                <a
                                    href="https://instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e6b879] hover:text-[#590b0b] transition"
                                >
                                    <span className="text-xl font-bold">◎</span>
                                </a>


                                <a
                                    href="https://facebook.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e6b879] hover:text-[#590b0b] transition"
                                >
                                    <span className="text-2xl font-bold">f</span>
                                </a>


                                <a
                                    href="https://x.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="X"
                                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e6b879] hover:text-[#590b0b] transition"
                                >
                                    <span className="text-xl font-bold">𝕏</span>
                                </a>


                                <a
                                    href="https://pinterest.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Pinterest"
                                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e6b879] hover:text-[#590b0b] transition"
                                >
                                    <span className="text-xl font-bold">℘</span>
                                </a>


                                <a
                                    href="https://youtube.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e6b879] hover:text-[#590b0b] transition"
                                >
                                    <span className="text-lg">▶</span>
                                </a>


                                <a
                                    href="https://linkedin.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                    className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#e6b879] hover:text-[#590b0b] transition"
                                >
                                    <span className="text-lg font-bold">in</span>
                                </a>

                            </div>

                        </div>

                    </div>



                    <div className="border-t border-dashed border-white/60"></div>



                    <div className="text-center pt-5 space-y-2">


                        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-base">

                            <Link
                                to="/privacy"
                                className="hover:text-[#e6b879] transition"
                            >
                                Privacy Policy
                            </Link>

                            <span className="text-white/50">|</span>

                            <Link
                                to="/terms"
                                className="hover:text-[#e6b879] transition"
                            >
                                Terms & Conditions
                            </Link>

                            <span className="text-white/50">|</span>

                            <Link
                                to="/returns"
                                className="hover:text-[#e6b879] transition"
                            >
                                Return & Refund Policy
                            </Link>

                        </div>



                        <p className="text-base">
                            © {new Date().getFullYear()} SpeeDine. All rights reserved.
                        </p>



                        <p className="text-base">
                            Powered by{" "}
                            <a
                                href="#"
                                className="text-blue-400 hover:text-blue-300 transition"
                            >
                                extechnology
                            </a>
                        </p>

                    </div>

                </div>

            </footer>


        </>
    );
};

export default HomeSections;
