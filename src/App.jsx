import { Analytics } from '@vercel/analytics/react';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="app-container">
          {/* Background Shapes */}
          <div className="bg-shape shape-purple"></div>
          <div className="bg-shape shape-blue"></div>
          <div className="bg-shape shape-pink"></div>

          <Navbar />
          <main>
            <Hero />
            <Services />
            <Projects />
            <Pricing />
          </main>
          <Footer />
        </div>
        <Analytics />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
