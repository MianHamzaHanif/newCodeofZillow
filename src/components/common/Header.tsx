'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ConnectWallet from './ConnectWallet';
import { usePathname } from 'next/navigation';
import '../../app/home.css';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Navigation items object
  const navigationItems = [
    { name: 'Register', href: '/register' },
    { name: 'Staking', href: '/staking' },
    { name: 'Levels', href: '/levels' },
    { name: 'Achievement & Pool', href: '/achievement' },
    { name: 'Withdraw', href: '/withdraw' },
    { name: 'Contact', href: '/contact' },
    // { name: 'Promotions', href: '/promotions' },
    // { name: 'Presentation', href: '/presentation' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
      <div className="container">
        <Link className="navbar-brand" href="/">
          <Image
            src="/assets/logo.svg"
            alt="Zillow Vortex"
            width={280}
            height={47}
            priority
            className="brand-img"
          />
        </Link>

        {/* Mobile actions: wallet + hamburger */}
        <div className="d-flex d-lg-none align-items-center ms-auto gap-2 flex-nowrap">
          <ConnectWallet />
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {navigationItems.map((item) => (
              <li key={item.href} className="nav-item">
                <Link
                  className={`nav-link ${pathname === item.href ? 'nav-link-active' : ''}`}
                  href={item.href}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <ConnectWallet />
        </div>
      </div>
    </nav>
  );
};

export default Header; 
