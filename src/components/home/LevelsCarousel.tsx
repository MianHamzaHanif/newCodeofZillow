'use client';

import React from 'react';
import Image from 'next/image';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../../app/home.css';

const LevelsCarousel: React.FC = () => {
    const sliderRef = React.useRef<Slider>(null);
    const levels = [
        { level: 1, selfHoldRequirement: '50', directReferrals: 1, directRewardPercent: '15%', color: 'yellow' },
        { level: 2, selfHoldRequirement: '200', directReferrals: 3, directRewardPercent: '12%', color: 'green' },
        { level: 3, selfHoldRequirement: '500', directReferrals: 5, directRewardPercent: '10%', color: 'yellow' },
        { level: 4, selfHoldRequirement: '700', directReferrals: 7, directRewardPercent: '8%', color: 'green' },
        { level: 5, selfHoldRequirement: '900', directReferrals: 10, directRewardPercent: '5%', color: 'yellow' },
        { level: 6, selfHoldRequirement: '1,000', directReferrals: 13, directRewardPercent: '3%', color: 'green' },
        { level: 7, selfHoldRequirement: '1,200', directReferrals: 15, directRewardPercent: '2%', color: 'yellow' },
        { level: 8, selfHoldRequirement: '1,500', directReferrals: 17, directRewardPercent: '2%', color: 'green' },
        { level: 9, selfHoldRequirement: '1,700', directReferrals: 20, directRewardPercent: '2%', color: 'yellow' },
        { level: 10, selfHoldRequirement: '2,500', directReferrals: 30, directRewardPercent: '5%', color: 'green' },
    ];

    const settings = {
        dots: false,
        infinite: true,
        speed: 600,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        initialSlide: 0,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    return (
        <section className="py-5 levels-carousel-section" style={{
            background: '#032233',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Image */}
            <div
                className="position-absolute w-100 h-100"
                style={{
                    top: 0,
                    left: 50,
                    right: 0,
                    bottom: 0,
                    zIndex: 0,
                    opacity: 0.6,
                    backgroundImage: 'url(/assets/frame.svg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                }}
            />
            <div className="container pt-5 pb-5 position-relative" style={{ zIndex: 1 }}>
                <div className="text-center mb-5">
                    <h2
                        className="fw-bold fs-1 mb-3"
                        style={{
                            color: '#ffffff',
                            fontSize: '3rem',
                            fontWeight: '900',
                            textShadow: '0 3px 6px rgba(0, 0, 0, 0.7), 0 0 20px rgba(255, 255, 255, 0.3)',
                            letterSpacing: '2px'
                        }}
                    >
                        STAKING LEVELS
                    </h2>
                </div>

                <div className="levels-carousel-wrapper position-relative">
                    {/* Left Arrow */}
                    <div className="position-absolute start-0 top-50 translate-middle-y" style={{ zIndex: 10 }}>
                        <button
                            className="nav-arrow nav-arrow-left"
                            onClick={() => sliderRef.current?.slickPrev()}
                            style={{
                                width: '40px',
                                height: '40px',
                                background: 'rgba(0, 255, 136, 0.1)',
                                border: '2px solid #00FF88',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                backdropFilter: 'blur(10px)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 255, 136, 0.2)';
                                e.currentTarget.style.transform = 'scale(1.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 255, 136, 0.1)';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 18L9 12L15 6" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>

                    {/* Right Arrow */}
                    <div className="position-absolute end-0 top-50 translate-middle-y" style={{ zIndex: 10 }}>
                        <button
                            className="nav-arrow nav-arrow-right"
                            onClick={() => sliderRef.current?.slickNext()}
                            style={{
                                width: '40px',
                                height: '40px',
                                background: 'rgba(0, 255, 136, 0.1)',
                                border: '2px solid #00FF88',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                backdropFilter: 'blur(10px)'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 255, 136, 0.2)';
                                e.currentTarget.style.transform = 'scale(1.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(0, 255, 136, 0.1)';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 18L15 12L9 6" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>

                    <Slider ref={sliderRef} {...settings} className="levels-slider">
                        {levels.map((level, index) => (
                            <div key={index} className="level-slide px-2">
                                <div
                                    className={`level-card ${level.color}-level`}
                                    style={{
                                        background: 'linear-gradient(145deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)',
                                        borderRadius: '20px',
                                        padding: '0',
                                        textAlign: 'center',
                                        boxShadow: `
                                            0 25px 50px rgba(0, 0, 0, 0.6),
                                            0 15px 30px rgba(0, 0, 0, 0.4),
                                            inset 0 2px 0 rgba(255, 255, 255, 0.2),
                                            inset 0 -1px 0 rgba(0, 0, 0, 0.3)
                                        `,
                                        border: '2px solid rgba(255, 255, 255, 0.2)',
                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                        cursor: 'pointer',
                                        minHeight: '440px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        backdropFilter: 'blur(20px)'
                                    }}
                                    onClick={() => {
                                        window.location.href = '/levels';
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-10px) scale(1.03)';
                                        e.currentTarget.style.boxShadow = `
                                            0 40px 80px rgba(0, 0, 0, 0.7),
                                            0 25px 60px rgba(0, 0, 0, 0.5),
                                            inset 0 2px 0 rgba(255, 255, 255, 0.4),
                                            inset 0 -2px 0 rgba(0, 0, 0, 0.2)
                                        `;
                                        e.currentTarget.style.borderColor = level.color === 'yellow' ? 'rgba(254, 231, 57, 0.8)' : 'rgba(0, 214, 163, 0.8)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                        e.currentTarget.style.boxShadow = `
                                            0 25px 50px rgba(0, 0, 0, 0.6),
                                            0 15px 30px rgba(0, 0, 0, 0.4),
                                            inset 0 2px 0 rgba(255, 255, 255, 0.2),
                                            inset 0 -1px 0 rgba(0, 0, 0, 0.3)
                                        `;
                                        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                                    }}
                                >
                                    {/* Top Section - Image Area */}
                                    <div style={{
                                        height: '300px',
                                        background: level.color === 'yellow'
                                            ? 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
                                            : 'linear-gradient(135deg, #00FF88 0%, #00CC6A 100%)',
                                        position: 'relative',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '18px 18px 0 0',
                                        overflow: 'hidden',
                                        border: '2px solid #ffffff',
                                        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                                    }}>
                                        {/* Level Image - Full Top Half */}
                                        <Image
                                            src={`/assets/home/images/Level-${level.level}.jpg`}
                                            alt={`Level ${level.level}`}
                                            width={400}
                                            height={300}
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover',
                                                zIndex: 1
                                            }}
                                            onError={(e) => {
                                                // Try fallback images
                                                const img = e.currentTarget as HTMLImageElement;
                                                if (img.src.includes(`Level-${level.level}`)) {
                                                    // Try baby gorilla for levels 1-2
                                                    if (level.level <= 2) {
                                                        img.src = '/assets/staking/babygorila.png';
                                                    } else {
                                                        // Try general level image
                                                        img.src = '/assets/levels/level.png';
                                                    }
                                                } else if (img.src.includes('babygorila.png')) {
                                                    // Try general level image
                                                    img.src = '/assets/levels/level.png';
                                                } else {
                                                    // Final fallback to emoji
                                                    img.style.display = 'none';
                                                    const parent = img.parentElement;
                                                    if (parent) {
                                                        parent.innerHTML = '<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 3rem; color: #ffffff; text-shadow: 0 4px 8px rgba(0, 0, 0, 0.5); z-index: 2;">🦍</div>';
                                                    }
                                                }
                                            }}
                                        />

                                        {/* Rarity Badge */}
                                        <div style={{
                                            position: 'absolute',
                                            top: '12px',
                                            left: '12px',
                                            background: 'linear-gradient(135deg, #2d3748 0%, #1a202c 100%)',
                                            color: '#ffffff',
                                            padding: '6px 12px',
                                            borderRadius: '12px',
                                            fontSize: '0.7rem',
                                            fontWeight: '700',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            boxShadow: '0 3px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                                            textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
                                            zIndex: 2
                                        }}>
                                            Level {level.level}
                                        </div>

                                        {/* Price Badge */}
                                        <div style={{
                                            position: 'absolute',
                                            bottom: '12px',
                                            right: '12px',
                                            background: 'linear-gradient(135deg, #2d3748 0%, #1a202c 100%)',
                                            color: '#ffffff',
                                            padding: '8px 12px',
                                            borderRadius: '12px',
                                            fontSize: '0.8rem',
                                            fontWeight: '800',
                                            border: '1px solid rgba(255, 255, 255, 0.3)',
                                            boxShadow: '0 3px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                                            textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
                                            zIndex: 2
                                        }}>
                                            {level.selfHoldRequirement} <span style={{ color: level.color === 'yellow' ? '#FFD700' : '#00FF88' }}>ZYLO</span>
                                        </div>
                                    </div>

                                    {/* Bottom Section - Data Area */}
                                    <div style={{
                                        background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 100%)',
                                        padding: '1.5rem',
                                        flex: 1,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        borderRadius: '0 0 18px 18px',
                                        border: '1px solid rgba(255, 255, 255, 0.2)'
                                    }}>
                                        {/* Title */}
                                        <div style={{ marginBottom: '1rem' }}>
                                            <h3 style={{
                                                fontSize: '1.4rem',
                                                fontWeight: '800',
                                                color: level.color === 'yellow' ? '#FFD700' : '#00FF88',
                                                margin: '0 0 0.5rem 0',
                                                textShadow: '0 3px 6px rgba(0, 0, 0, 0.7), 0 0 10px rgba(255, 215, 0, 0.3)'
                                            }}>
                                                STAKING LEVEL {level.level}
                                            </h3>
                                            <div style={{
                                                fontSize: '0.8rem',
                                                color: '#FCE400',
                                                fontWeight: '600',
                                                textTransform: 'uppercase',
                                                letterSpacing: '1px',
                                                textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
                                            }}>
                                                ZYLO TOKEN
                                            </div>
                                        </div>

                                        {/* Stats Grid */}
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: '1rem'
                                        }}>
                                            {/* Direct Referrals */}
                                            <div style={{
                                                textAlign: 'center'
                                            }}>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    color: 'rgba(255, 255, 255, 0.8)',
                                                    fontWeight: '600',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px',
                                                    marginBottom: '0.3rem',
                                                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
                                                }}>
                                                    Direct Referrals
                                                </div>
                                                <div style={{
                                                    fontSize: '1.2rem',
                                                    fontWeight: '800',
                                                    color: level.color === 'yellow' ? '#FFD700' : '#00FF88',
                                                    textShadow: '0 3px 6px rgba(0, 0, 0, 0.5), 0 0 8px rgba(255, 215, 0, 0.3)'
                                                }}>
                                                    {level.directReferrals}
                                                </div>
                                            </div>

                                            {/* Direct Reward */}
                                            <div style={{
                                                textAlign: 'center'
                                            }}>
                                                <div style={{
                                                    fontSize: '0.7rem',
                                                    color: 'rgba(255, 255, 255, 0.8)',
                                                    fontWeight: '600',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '0.5px',
                                                    marginBottom: '0.3rem',
                                                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)'
                                                }}>
                                                    Direct Reward
                                                </div>
                                                <div style={{
                                                    fontSize: '1.2rem',
                                                    fontWeight: '800',
                                                    color: level.color === 'yellow' ? '#FFD700' : '#00FF88',
                                                    textShadow: '0 3px 6px rgba(0, 0, 0, 0.5), 0 0 10px rgba(255, 215, 0, 0.3)'
                                                }}>
                                                    {level.directRewardPercent}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>

            <style jsx>{`
        .levels-carousel-section {
          position: relative;
          overflow: hidden;
        }
        
                 .levels-carousel-wrapper {
           padding: 0 40px;
         }
        
                 .nav-arrow {
           outline: none;
           border: none;
         }
         
         .nav-arrow:focus {
           outline: none;
         }
        
        .levels-slider {
          margin: 0 -10px;
        }
        
        .level-slide {
          outline: none;
        }
        
        .level-card {
          position: relative;
          overflow: hidden;
        }
        
        .level-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 100%);
          pointer-events: none;
        }
        
        .yellow-level {
          background: linear-gradient(145deg, rgba(254, 231, 57, 0.15) 0%, rgba(254, 231, 57, 0.25) 50%, rgba(254, 231, 57, 0.1) 100%) !important;
          position: relative;
        }
        
        .yellow-level::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, transparent 50%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 20px;
          pointer-events: none;
        }
        
        .green-level {
          background: linear-gradient(145deg, rgba(0, 214, 163, 0.15) 0%, rgba(0, 214, 163, 0.25) 50%, rgba(0, 214, 163, 0.1) 100%) !important;
          position: relative;
        }
        
        .green-level::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, transparent 50%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 20px;
          pointer-events: none;
        }
        
                 @media (max-width: 768px) {
           .levels-carousel-wrapper {
             padding: 0 20px;
           }
          
                     .nav-arrow {
             width: 40px !important;
             height: 40px !important;
           }
           
           .nav-arrow svg {
             width: 16px !important;
             height: 16px !important;
           }
        }
      `}</style>
        </section>
    );
};

export default LevelsCarousel; 