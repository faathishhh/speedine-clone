import Hero from "./components/Hero";
import HomeSections from "./components/HomeSections";
import NavBar from "./components/NavBar";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
    return (
        <div>
            <NavBar />
            <Hero/>
            <HomeSections/>
            <WhatsAppButton/>
        </div>
    );
}

export default App;