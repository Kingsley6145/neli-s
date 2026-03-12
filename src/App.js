import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import './App.css';
import TopBar from './components/TopBar/TopBar';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ChatWidget from './components/ChatWidget/ChatWidget';
import { AuthProvider } from './contexts/AuthContext';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function App() {
  // Commented out admin panel functionality for now
  // const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // const handleOpenAdminPanel = () => {
  //   setIsAdminPanelOpen(true);
  // };

  // const handleCloseAdminPanel = () => {
  //   setIsAdminPanelOpen(false);
  // };

  return (
    <HelmetProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <TopBar />
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
            <Footer onNSIconClick={() => {}} />
            {/* <Footer onNSIconClick={handleOpenAdminPanel} /> */}
            <ChatWidget />
            {/* <AdminContactPanel isOpen={isAdminPanelOpen} onClose={handleCloseAdminPanel} /> */}
          </div>
        </Router>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
