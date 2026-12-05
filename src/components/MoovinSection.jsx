import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShoppingCart, Star } from "lucide-react";

// Import product images
import spicyFishCurry from "../assets/spicy-fish-curry.jpg";
import beefFryMix from "../assets/beef-fry-mix.jpg";

const MoovinSection = () => {

    const products = [
        {
            name: "Spicy Fish Curry 100g",
            description:
                "Spicy Fish curry is a bold, flavorful dish made with fresh fish simmered in a rich masala of onion,...",
            price: "₹110.00",
            image: spicyFishCurry,
            weight: "100g",
            reviews: "128"
        },
        {
            name: "Beef Fry Mix 70g",
            description:
                "Kerala Beef fry (Beef ularthiyath) is a legendary dish from Kerala, made by slow roasting beef with coconut...",
            price: "₹118.00",
            image: beefFryMix,
            weight: "70g",
            reviews: "128"
        }
    ];

    return (
        <section className="bg-white py-10 px-4 md:px-8">

            <div className="max-w-7xl mx-auto">

                {/* HEADING */}

                <div className="text-center mb-10">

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
                            className="bg-white rounded-[22px] overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
                        >

                            {/* PRODUCT IMAGE SECTION */}

                            <div className="relative h-[280px] md:h-[300px] flex items-center justify-center px-6 pt-5 overflow-hidden">

                                {/* PRODUCT IMAGE */}

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
                                />

                                {/* DARK GRADIENT OVERLAY */}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                </div>


                                {/* WEIGHT BADGE */}

                                <span className="absolute bottom-5 right-5 bg-white text-[#710000] text-lg font-semibold px-4 py-1.5 rounded-full shadow-md z-10">
                                    {product.weight}
                                </span>


                                {/* VIEW PRODUCT BUTTON */}

                                <Link
                                    to="/products"
                                    className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white text-[#710000] px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20 whitespace-nowrap hover:bg-[#710000] hover:text-white"
                                >
                                    View Product
                                    <ArrowRight size={18} />
                                </Link>

                            </div>


                            {/* PRODUCT DETAILS */}

                            <div className="px-5 pt-4 pb-5 md:px-6 flex-1">

                                {/* PRODUCT NAME */}

                                <h3 className="font-semibold text-[#710000] text-xl md:text-2xl">
                                    {product.name}
                                </h3>


                                {/* DESCRIPTION */}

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
                        className="inline-flex items-center gap-3 bg-[#710000] text-white px-10 py-4 rounded-full font-semibold shadow-lg hover:bg-[#920b0b] hover:scale-105 transition-all duration-300"
                    >
                        View All Products
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </div>

        </section>
    );
};

export default MoovinSection;