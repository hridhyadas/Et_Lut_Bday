import SparkleBackground from './components/SparkleBackground';
import HeroSection from './components/HeroSection';
import LetterSection from './components/LetterSection';
import GallerySection from './components/GallerySection';
import FinaleSection from './components/FinaleSection';
import Footer from './components/Footer';

export default function App() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <SparkleBackground />
      <main className="page-content">
        <HeroSection onScrollNext={() => scrollToSection('letter')} />
        <LetterSection onScrollNext={() => scrollToSection('gallery')} />
        <GallerySection onScrollNext={() => scrollToSection('finale')} />
        <FinaleSection onScrollTop={() => scrollToSection('home')} />
      </main>
      <Footer />
    </>
  );
}
