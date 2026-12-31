import React, { useState } from 'react';
import logoImage from '../../assets/images/logo.webp';
import styles from './Header.module.css';

// Navigation links shown in the header.
const navLinks = [
    { label: 'News', href: '#news' },
    { label: 'Elements', href: '#elements' },
    { label: 'Game Modes', href: '#game-modes' }
];

const Header: React.FC = () => {
    // Controls whether the mobile menu is open.
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                {/* Game logo */}
                <a href="#home" className={styles.logo} onClick={closeMenu}>
                    <img
                        src={logoImage}
                        alt="Tournament of Elements home"
                        className={styles.logoImage}
                    />
                </a>

                {/* Main navigation */}
                <nav
                    id="main-navigation"
                    aria-label="Main navigation"
                    className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}
                >
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={closeMenu}>
                            {link.label}
                        </a>
                    ))}

                    {/* Join button inside the mobile menu */}
                    <a href="#join" className={styles.mobileJoinButton} onClick={closeMenu}>
                        Join the Tournament
                    </a>
                </nav>

                {/* Join button on desktop */}
                <a href="#join" className={styles.joinButton}>
                    Join the Tournament
                    <span aria-hidden="true">›</span>
                </a>

                {/* Hamburger button on mobile */}
                <button
                    type="button"
                    className={`${styles.menuButton} ${isMenuOpen ? styles.menuButtonOpen : ''}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="main-navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
