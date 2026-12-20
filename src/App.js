import React from 'react';
import './App.css';
import MatrixRain from './components/Common/MatrixRain';
import NavBot from './components/Pages/NavBot/NavBoot';
import Home from './components/Pages/Home/Home';
import About from './components/Pages/About/About';
import MyTimeline from './components/Pages/Timeline/MyTimeline';
import Project from './components/Pages/Project/Project';
import Footer from './components/Pages/Footer/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <MatrixRain />
      <NavBot />
      <main>
        <Home />
        <About />
        <MyTimeline />
        <Project />
      </main>
      <Footer />
    </div>
  );
}

export default App;
