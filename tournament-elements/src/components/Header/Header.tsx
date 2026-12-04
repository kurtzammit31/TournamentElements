import React, { useState } from 'react';
import styles from './Header.module.css';
 
const Header: React.FC = () => {
    // Controls whether the mobile navigation menu is open
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
 
    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };
 
    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const logoImages = import.meta.glob<string>(
    '../../assets/images/logo.png',
    { eager: true, query: '?url', import: 'default' }
    );

    const logoImage = logoImages['../../assets/images/logo.png'];
 
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                {/* Game logo */}
                <a
                    href="#home"
                    className={styles.logo}
                    aria-label="Tournament of Elements home"
                    onClick={closeMenu}
                >
                    <img
                        src={logoImage}
                        alt="Tournament of Elements"
                        className={styles.logoImage}
                    />
                </a>

                {/* Main navigation */}
                <nav
                    id="main-navigation"
                    aria-label="Main navigation"
                    className={`${styles.navigation} ${
                        isMenuOpen ? styles.navigationOpen : ''
                    }`}
                >
                    <a href="#news" onClick={closeMenu}>
                        News
                    </a>

                    <a href="#elements" onClick={closeMenu}>
                        Elements
                    </a>

                    <a href="#game-modes" onClick={closeMenu}>
                        Game Modes
                    </a>

                    {/* CTA displayed inside the mobile menu */}
                    <a
                        href="#join"
                        className={styles.mobileJoinButton}
                        onClick={closeMenu}
                    >
                        Join the Tournament
                    </a>
                </nav>

                {/* Desktop call-to-action button */}
                <a href="#join" className={styles.joinButton}>
                    Join the Tournament
                    <span aria-hidden="true">›</span>
                </a>

                {/* Mobile hamburger menu */}
                <button
                    type="button"
                    className={`${styles.menuButton} ${
                        isMenuOpen ? styles.menuButtonOpen : ''
                    }`}
                    onClick={toggleMenu}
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