import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import GlobalBackground3D from './components/GlobalBackground3D';

function App() {
  return (
    <div className="min-h-screen bg-[#0f0f1a] relative">
      {/* Global 3D Background */}
      <GlobalBackground3D />
      
      {/* Content (z-index above background) */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Features />
        <HowItWorks />
        <UseCases />
        <Pricing />
        <Testimonials />
        <FAQ />
        <ContactForm />
        <Footer />
      </div>
    </div>
  );
}

export default App;