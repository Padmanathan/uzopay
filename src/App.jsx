import React, { useEffect, useRef } from 'react';
//import gsap from 'gsap';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import HeroPrimary from './components/HeroPrimary/HeroPrimary.jsx';
import HeroSecondary from './components/HeroSecondary/HeroSecondary.jsx';
import HeroTeritary from './components/HeroTeritary/HeroTeritary.jsx';
import HeroVideo from './components/HeroVideo/HeroVideo.jsx';
import HeroTwoColunm from './components/HeroTwoClounm/HeroTwoColunm.jsx';
import HeroSingleLengthyClounm from './components/HeroSingleLengthyClounm/HeroSingleLengthyClounm.jsx';
import PrimaryCarousel from './components/PrimaryCarousel/PrimaryCarousel.jsx';
import Footer from './components/Footer/Footer.jsx';

const App = () => {
  const appRef = useRef(null);

  useEffect(() => {
  }, []);

  return (
    <div ref={appRef} className='container-fluid'>
      <Header />
      <main>
      <Hero />
      <HeroPrimary/>
      <HeroSecondary />
      <HeroTeritary />
      <HeroVideo/>
      <HeroTwoColunm/>
      <HeroSingleLengthyClounm/>
      <PrimaryCarousel/>
      </main>
      <Footer />
    </div>
  );
};

export default App;