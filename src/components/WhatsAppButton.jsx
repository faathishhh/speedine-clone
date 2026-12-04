import whatsappImage from "../assets/whatsapp.svg";

const WhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="fixed bottom-5 right-5 z-[100] w-14 h-14 flex items-center justify-center"
        >

            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30"></span>

            <span className="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-20"></span>

            <img
                src={whatsappImage}
                alt="WhatsApp"
                className="relative z-10 w-15 h-15 object-contain"
            />

        </a>
    );
};

export default WhatsAppButton;