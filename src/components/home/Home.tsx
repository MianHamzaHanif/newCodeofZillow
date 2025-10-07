'use client';

import React from 'react';
import Hero from './Hero';
import NetworkStats from './NetworkStats';
import SecureTransparent from './SecureTransparent';
import LevelsCarousel from './LevelsCarousel';
import StakingSteps from './StakingSteps';
import DownloadApp from './DownloadApp';
import FAQ from './FAQ';
import Community from './Community';
import '../../app/home.css';

const Home: React.FC = () => {
    return (
        <div className="home-wrapper">
            {/* Background Image - Covers both Hero and NetworkStats */}
            {/* <div className="position-absolute" style={{ 
        top: 0, 
        left: 0, 
        right: 0,
        bottom: 0,
        zIndex: '9',
        opacity: '0.9',
        height: '100vh', // Covers both hero and network stats
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Image 
          src="/assets/hero-bg.svg" 
          alt="Hero Background" 
          width={1920} 
          height={1580}
          style={{ 
            width: '100%', 
            height: '150%', 
            objectFit: 'contain',
            objectPosition: 'center'
          }}
        />
      </div> */}

            {/* <div className="position-absolute" style={{
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 111,  // ✅ Use 0 instead of -1
                opacity: 0.9,
                height: '110vh',
                width: '100%',
            }}>
                <Image
                    src="/assets/hero-bg.svg"
                    alt="Hero Background"
                    fill // ✅ use "fill" to avoid setting fixed width/height
                    style={{
                        objectFit: 'contain',
                        objectPosition: 'center',
                    }}
                />
            </div> */}

            {/* Content Sections */}
            <div className="position-relative" style={{background: "#032233"}}>
                {/* <div className=''></div> */}
                <Hero />
                <NetworkStats />
            </div>

            {/* Other sections without background */}
            <SecureTransparent />
            <LevelsCarousel />
            <StakingSteps />
            <DownloadApp />
            <FAQ />
            <Community />
        </div>
    );
};

export default Home; 
