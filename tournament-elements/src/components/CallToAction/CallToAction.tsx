import React from 'react';
import coverImage from '../../assets/images/game-cover.png';
import backgroundImage from '../../assets/images/callToAction-background.jpg';
import Divider from '../Divider/Divider';
import styles from './CallToAction.module.css';

const CallToAction: React.FC = () => {
    return (
        <section id="join" className={styles.ctaSection}>
            {/* Background scenery and overlay */}
            <img src={backgroundImage} alt="" aria-hidden="true" className={styles.backgroundImage} />
            <div className={styles.backgroundOverlay} aria-hidden="true"></div>

            <div className={styles.container}>
                {/* 3D game box with a glow underneath */}
                <div className={styles.coverWrapper}>
                    <div className={styles.cover}>
                        <img
                            src={coverImage}
                            alt="Tournament of Elements game cover featuring the eight elemental champions"
                            className={styles.coverImage}
                            loading="lazy"
                        />
                    </div>
                    <div className={styles.coverGlow} aria-hidden="true"></div>
                </div>

                {/* Text and Buy Now button */}
                <div className={styles.content}>
                    <Divider />
                    <p className={styles.subtitle}>Tournament of Elements</p>
                    <h2 className={styles.title}>Claim Your Glory</h2>
                    <p className={styles.description}>
                        Master your element. Challenge your rivals. Defend the realms.
                        Your journey to becoming an elemental champion begins here.
                    </p>

                    <button type="button" className={styles.buyButton}>
                        Buy Now
                        <span className={styles.arrow} aria-hidden="true">→</span>
                    </button>

                    <p className={styles.tagline}>One Element. One Destiny.</p>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
