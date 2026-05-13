import { useState } from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import ProfileDrawer from './components/ProfileDrawer';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav" id="main-nav">
        <div className="container nav-inner">
          <a href="#hero" className="nav-logo">
            JT<span className="nav-logo-dot">.</span>
          </a>
          <div className="nav-links">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#education" className="nav-link">Education</a>
          </div>
          <button
            className="nav-profile-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open profile"
            id="profile-btn"
          >
            <div className="nav-avatar">
              <span>JT</span>
            </div>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
      </main>

      <Footer />

      {/* Profile Drawer */}
      <ProfileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
