import { FastForward } from "lucide-react";
import Hero from "./components/Hero";
import HomeSections from "./components/HomeSections";
import NavBar from "./components/NavBar";
import WhatsAppButton from "./components/WhatsAppButton";
import MoovinSection from "./components/MoovinSection";

function App() {
    return (
        <div>
            <NavBar />
            <Hero/>
            <MoovinSection/>
            
            <HomeSections/>
        
            <WhatsAppButton/>
        </div>
    );
}

export default App;