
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

    // FAST MOVING PRODUCTS
    const products = [
        {
            name: "Spicy Fish Curry 100g",
            description:
                "Spicy Fish curry is a bold, flavorful dish made with fresh fish simmered in a rich masala of onion,...",
            price: "₹110.00",
            image: "/images/spicy-fish-curry.png",
            weight: "100g",
            reviews: "128"
        },
        {
            name: "Beef Fry Mix 70g",
            description:
                "Kerala Beef fry (Beef ularthiyath) is a legendary dish from Kerala, made by slow roasting beef with coconut...",
            price: "₹118.00",
            image: "/images/beef-fry-mix.png",
            weight: "70g",
            reviews: "128"
        }
    ];

    return (
        <>

            {/* ========================================
                FAST MOVING PRODUCTS
            ======================================== */}

            <section className="bg-white py-10 px-4 md:px-8">

                <div className="max-w-7xl mx-auto">

                    {/* HEADING */}

                    <div className="text-center mb-8">

                        <span className="inline-block bg-[#fbf2d8] text-[#710000] px-5 py-2 rounded-full text-sm font-semibold">
                            Fresh Collections
                        </span>

                        <h2 className="text-3xl md:text-5xl font-bold text-[#710000] mt-3">
                            Fast Moving Products
                        </h2>

                        <p className="text-gray-500 mt-2 text-base md:text-xl">
                            Discover our premium spices, crafted for authentic taste and exceptional quality.
                        </p>

                    </div>

                    {/* PRODUCTS GRID */}

                    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">

                        {products.map((product, index) => (

                            <div
                                key={index}
                                className="bg-white rounded-[22px] overflow-hidden group shadow-md hover:shadow-lg transition duration-300"
                            >

                                {/* PRODUCT IMAGE */}

                                <div className="relative h-[280px] md:h-[300px] flex items-center justify-center px-6 pt-5">

                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full object-contain group-hover:scale-105 transition duration-500"
                                    />

                                    {/* WEIGHT BADGE */}

                                    <span className="absolute bottom-4 right-5 bg-white text-[#710000] text-lg font-semibold px-3 py-1.5 rounded-full shadow">
                                        {product.weight}
                                    </span>

                                </div>

                                {/* PRODUCT DETAILS */}

                                <div className="px-5 pb-5 pt-2 md:px-6">

                                    <h3 className="font-semibold text-[#710000] text-xl md:text-2xl">
                                        {product.name}
                                    </h3>

                                    <p className="text-gray-500 text-sm md:text-base leading-6 mt-2 line-clamp-2">
                                        {product.description}
                                    </p>

                                    {/* PRICE AND CART */}

                                    <div className="flex justify-between items-center mt-3">

                                        <span className="text-[#710000] font-bold text-2xl">
                                            {product.price}
                                        </span>

                                        <Link
                                            to="/products"
                                            aria-label={`View ${product.name}`}
                                            className="bg-[#710000] text-white h-11 w-11 flex items-center justify-center rounded-xl hover:bg-[#920b0b] transition"
                                        >
                                            <ShoppingCart size={22} />
                                        </Link>

                                    </div>

                                    {/* STAR RATINGS */}

                                    <div className="flex items-center gap-1 mt-3 text-yellow-400">

                                        {[1, 2, 3, 4, 5].map((star) => (

                                            <Star
                                                key={star}
                                                size={20}
                                                fill="currentColor"
                                                strokeWidth={1.5}
                                            />

                                        ))}

                                        <span className="text-gray-500 text-sm ml-3">
                                            ({product.reviews})
                                        </span>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* VIEW ALL PRODUCTS */}

                    <div className="text-center mt-10">

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-3 bg-[#710000] text-white px-10 py-4 rounded-full font-semibold shadow-lg hover:bg-[#920b0b] transition"
                        >
                            View All Products
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                </div>

            </section>


            {/* ========================================
                PROMOTIONAL VIDEO SECTION
            ======================================== */}

            <section className="relative w-full h-[350px] md:h-[500px] overflow-hidden group cursor-pointer">

                {/* BACKGROUND IMAGE */}

                <img
                    src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1600"
                    alt="Delicious food"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                {/* DARK OVERLAY */}

                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition-all duration-700" />

                {/* CONTENT */}

                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-5">

                    {/* PLAY BUTTON */}

                    <button
                        type="button"
                        aria-label="Play recipe video"
                        className="w-20 h-20 rounded-full bg-white text-[#7d1e32] flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300"
                    >
                        <Play size={32} fill="currentColor" />
                    </button>

                    {/* HIDDEN TEXT - APPEARS ON HOVER */}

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


            {/* ========================================
                ABOUT SECTION
            ======================================== */}

            <section className="bg-white py-16 md:py-20 px-4 md:px-8">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT SIDE - DESCRIPTION */}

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

                    {/* RIGHT SIDE - FOUR IMAGES */}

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


            {/* ========================================
                FOOTER
            ======================================== */}

            <footer className="bg-[#3d101d] text-white pt-16 pb-6 px-5 md:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

                        {/* BRAND */}

                        <div>

                            <h2 className="text-3xl font-bold">
                                spee<span className="text-[#e6b879]">Dine</span>
                            </h2>

                            <p className="text-gray-300 text-sm leading-7 mt-5">
                                Bringing authentic flavours to your kitchen.
                                Discover delicious products and make every
                                meal special with speeDine.
                            </p>

                            <div className="flex flex-wrap gap-5 mt-6">

                                <a href="#" className="hover:text-[#e6b879] transition">
                                    Instagram
                                </a>

                                <a href="#" className="hover:text-[#e6b879] transition">
                                    Facebook
                                </a>

                                <a href="#" className="hover:text-[#e6b879] transition">
                                    YouTube
                                </a>

                            </div>

                        </div>

                        {/* QUICK LINKS */}

                        <div>

                            <h3 className="font-bold text-lg mb-6">
                                Quick Links
                            </h3>

                            <ul className="space-y-4 text-gray-300 text-sm">

                                <li>
                                    <Link to="/" className="hover:text-[#e6b879]">
                                        Home
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/about" className="hover:text-[#e6b879]">
                                        About Us
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/products" className="hover:text-[#e6b879]">
                                        Products
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/recipes" className="hover:text-[#e6b879]">
                                        Recipes
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/contact" className="hover:text-[#e6b879]">
                                        Contact
                                    </Link>
                                </li>

                            </ul>

                        </div>

                        {/* CUSTOMER SERVICE */}

                        <div>

                            <h3 className="font-bold text-lg mb-6">
                                Customer Service
                            </h3>

                            <ul className="space-y-4 text-gray-300 text-sm">

                                <li>
                                    <Link to="/faq" className="hover:text-[#e6b879]">
                                        FAQs
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/shipping" className="hover:text-[#e6b879]">
                                        Shipping Policy
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/returns" className="hover:text-[#e6b879]">
                                        Return Policy
                                    </Link>
                                </li>

                                <li>
                                    <Link to="/privacy" className="hover:text-[#e6b879]">
                                        Privacy Policy
                                    </Link>
                                </li>

                            </ul>

                        </div>

                        {/* CONTACT */}

                        <div>

                            <h3 className="font-bold text-lg mb-6">
                                Contact Us
                            </h3>

                            <ul className="space-y-5 text-gray-300 text-sm">

                                <li className="flex gap-3 items-start">
                                    <MapPin size={19} className="text-[#e6b879] shrink-0" />
                                    <span>Your business address</span>
                                </li>

                                <li className="flex gap-3 items-center">
                                    <Phone size={18} className="text-[#e6b879] shrink-0" />
                                    <span>Your phone number</span>
                                </li>

                                <li className="flex gap-3 items-center">
                                    <Mail size={18} className="text-[#e6b879] shrink-0" />
                                    <span>Your email address</span>
                                </li>

                            </ul>

                        </div>

                    </div>

                    {/* COPYRIGHT */}

                    <div className="border-t border-white/20 pt-6 text-center text-gray-300 text-sm">

                        © {new Date().getFullYear()} speeDine. All Rights Reserved.

                    </div>

                </div>

            </footer>

        </>
    );
};

export default HomeSections;
