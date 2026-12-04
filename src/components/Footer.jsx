import React from 'react'

const Footer = () => {
    return (
        <div>
            {/* ================= FOOTER ================= */}

            < footer className="relative bg-[#570b0b] text-white pt-5 pb-3 px-5 overflow-hidden" >

                {/* Decorative Background */}

                < div className="absolute inset-0 pointer-events-none opacity-10" >

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_30%,transparent_30px,#e6b879_31px,transparent_33px)] bg-[length:150px_120px]" />

                </div >

                <div className="relative max-w-[500px] mx-auto">

                    {/* Footer Columns */}

                    <div className="grid grid-cols-3 gap-4 pb-4">

                        {/* Quick Links */}

                        <div>

                            <h3 className="text-[10px] font-bold mb-2">
                                Quick Links
                            </h3>

                            <ul className="space-y-1 text-[8px] text-gray-200">

                                <li><Link to="/" className="hover:text-[#e6b879]">Home</Link></li>
                                <li><Link to="/about" className="hover:text-[#e6b879]">About</Link></li>
                                <li><Link to="/products" className="hover:text-[#e6b879]">Products</Link></li>
                                <li><Link to="/contact" className="hover:text-[#e6b879]">Contact</Link></li>
                                <li><Link to="/account" className="hover:text-[#e6b879]">Account</Link></li>

                            </ul>

                        </div>


                        {/* Address */}

                        <div>

                            <h3 className="text-[10px] font-bold mb-2">
                                Address
                            </h3>

                            <div className="text-[8px] text-gray-200 leading-4">

                                <p>SpeeDine</p>
                                <p>Malappuram,</p>
                                <p>Kerala 676 303, India</p>
                                <p>+91 9638 8777</p>
                                <p className="break-all">speedine.india@gmail.com</p>

                            </div>

                        </div>


                        {/* Follow Us */}

                        <div>
                            <h3 className="text-[10px] font-bold mb-2">
                                Follow Us
                            </h3>

                            <div className="flex flex-wrap gap-2 text-[9px]">

                                <a href="#" className="hover:text-[#e6b879]">
                                    Instagram
                                </a>

                                <a href="#" className="hover:text-[#e6b879]">
                                    Facebook
                                </a>

                                <a href="#" className="hover:text-[#e6b879]">
                                    YouTube
                                </a>

                                <a href="#" className="hover:text-[#e6b879]">
                                    LinkedIn
                                </a>

                            </div>
                        </div>

                    </div>


                    {/* Footer Bottom */}

                    <div className="border-t border-dashed border-white/50 pt-2 text-center">

                        <div className="flex flex-wrap justify-center gap-2 text-[7px] text-gray-200">

                            <Link to="/privacy" className="hover:text-[#e6b879]">
                                Privacy Policy
                            </Link>

                            <span>|</span>

                            <Link to="/terms" className="hover:text-[#e6b879]">
                                Terms & Conditions
                            </Link>

                            <span>|</span>

                            <Link to="/returns" className="hover:text-[#e6b879]">
                                Return & Refund Policy
                            </Link>

                        </div>

                        <p className="text-[7px] text-gray-300 mt-2">
                            © {new Date().getFullYear()} SpeeDine. All Rights Reserved.
                        </p>

                        <p className="text-[7px] text-gray-400 mt-1">
                            Powered by
                            <span className="text-[#e6b879]"> speeDine</span>
                        </p>

                    </div>

                </div>

            </footer >
        </div>
    )
}

export default Footer