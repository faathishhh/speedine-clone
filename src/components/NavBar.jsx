import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
    Search,
    ShoppingBag,
    UserRound,
    Menu,
    X,
    LogIn,
    UserPlus
} from "lucide-react";

import logo from "../assets/logo.png";

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Products", path: "/products" },
        { name: "Find Recipes", path: "/recipes" },
        { name: "Order Now", path: "/order" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <header className="w-full bg-white border-b border-gray-100 shadow-md sticky top-0 z-50">

            <nav className="max-w-7xl mx-auto px-4 md:px-6 h-25 flex items-center justify-between">


                <Link to="/" className="shrink-0">
                    <img
                        src={logo}
                        alt="speeDine Logo"
                        className="w-25 h-25  object-contain"
                    />
                </Link>


                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-10">

                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-[18px] transition-colors ${isActive
                                    ? "text-[#680b0b] font-semibold"
                                    : "text-gray-600 hover:text-[#680b0b]"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                </div>


                <div className="flex items-center gap-8 md:gap-5">

                    <button aria-label="Search">
                        <Search
                            size={22}
                            className="text-gray-700 hover:text-[#680b0b]"
                        />
                    </button>

                    <Link
                        to="/account"
                        aria-label="Account"
                        className="hidden lg:block"
                    >
                        <UserRound
                            size={22}
                            className="text-gray-700 hover:text-[#680b0b]"
                        />
                    </Link>

                    <Link to="/cart" aria-label="Cart">
                        <ShoppingBag
                            size={22}
                            className="text-gray-700 hover:text-[#680b0b]"
                        />
                    </Link>

                    <button
                        className="lg:hidden text-gray-700"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {menuOpen
                            ? <X size={23} />
                            : <Menu size={23} />
                        }
                    </button>

                </div>

            </nav>






            {menuOpen && (
                <div className="lg:hidden border-t border-gray-100 px-6 py-5 bg-white">

                    <div className="flex flex-col gap-5">

                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `text-[18px] transition-colors ${isActive
                                        ? "text-[#680b0b] font-semibold"
                                        : "text-gray-600 hover:text-[#680b0b]"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                    </div>

                    <div className="border-t border-gray-200 mt-6 pt-5 flex flex-col gap-5">

                        <Link
                            to="/login"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#680b0b]"
                        >
                            <LogIn size={19} />
                            <span className="text-[18px]">Login</span>
                        </Link>

                        <Link
                            to="/signup"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center gap-3 text-sm text-gray-700 hover:text-[#680b0b]"
                        >
                            <UserPlus size={19} />
                            <span className="text-[18px]">Sign Up</span>
                        </Link>

                    </div>

                </div>
            )}


        </header>
    );
};

export default Navbar;