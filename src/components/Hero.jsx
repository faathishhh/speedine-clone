import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Left side images
import left1 from "../assets/left1.webp";
import left2 from "../assets/left2.webp";
import left3 from "../assets/left3.webp";

// Right side images
import right1 from "../assets/right1.webp";
import right2 from "../assets/right2.webp";
import right3 from "../assets/right3.webp";

const Hero = () => {

    const [currentImage, setCurrentImage] = useState(0);
    const [whiteTransition, setWhiteTransition] = useState(false);

    const heroImages = [left1, left2, left3];

    const recipeCards = [
        {
            title: "Sambar Recipe",
            image: right1
        },
        {
            title: "Chicken Curry Recipe",
            image: right2
        },
        {
            title: "Instant Fish Curry",
            image: right3
        },
        {
            title: "Instant Meat Recipe",
            image: right1
        }
    ];

    // Image slider
    useEffect(() => {

        const interval = setInterval(() => {

            setWhiteTransition(true);

            setTimeout(() => {

                setCurrentImage((prev) =>
                    (prev + 1) % heroImages.length
                );

                setWhiteTransition(false);

            }, 400);

        }, 1000);

        return () => clearInterval(interval);

    }, []);

    return (
        <section className="w-full bg-white py-8 md:py-12">

            <div className="max-w-7xl mx-auto px-4 md:px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                    <div className="relative overflow-hidden rounded-2xl h-[280px] sm:h-[380px] md:h-[450px]">

                        <img
                            src={heroImages[currentImage]}
                            alt="Food collection"
                            className="w-full h-full object-cover"
                        />


                        <div
                            className={`absolute inset-0 bg-white pointer-events-none transition-opacity duration-500 ${whiteTransition
                                    ? "opacity-100"
                                    : "opacity-0"
                                }`}
                        />

                    </div>


                    {/* RIGHT SIDE - RECIPE CARDS */}

                    <div className="grid grid-cols-2 grid-rows-2 gap-4">

                        {recipeCards.map((recipe, index) => (

                            <Link
                                to="/recipes"
                                key={index}
                                className="relative overflow-hidden rounded-2xl min-h-[130px] group"
                            >

                                {/* Recipe Image */}

                                <img
                                    src={recipe.image}
                                    alt={recipe.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Dark Overlay */}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                {/* Recipe Title */}

                                <div className="absolute bottom-3 left-2 right-2 text-center">

                                    <h3 className="text-white text-xs sm:text-sm font-semibold">
                                        {recipe.title}
                                    </h3>

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Hero;