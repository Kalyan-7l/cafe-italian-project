// src/App.jsx
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Aboutus from './components/Aboutus';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      
      <main>
        {/* Hero has its own fade-in via CSS */}
        <Hero />
        
        {/* These sections slide in with a delay */}
        <Aboutus style={{ animation: 'slideInUp 1s ease-out 0.2s forwards', opacity: 0 }} />
        <Menu style={{ animation: 'slideInUp 1s ease-out 0.4s forwards', opacity: 0 }} />
        <Testimonials style={{ animation: 'slideInUp 1s ease-out 0.4s forwards', opacity: 0 }} />
      </main>
      
      <Footer style={{ animation: 'fadeIn 1s ease-out 0.5s forwards', opacity: 0 }} />
    </>
  );
}

export default App;