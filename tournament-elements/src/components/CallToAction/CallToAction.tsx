import React from 'react';
import Divider from '../Divider/Divider';
import styles from './CallToAction.module.css';

// Load the game cover and background artwork if available.
const ctaImages = import.meta.glob<string>(
    '../../assets/images/{game-cover,callToAction-background}.{jpg,png}',
    { eager: true, query: '?url', import: 'default' }
);

const coverImage =
    ctaImages['../../assets/images/game-cover.png'];

const backgroundImage =
    ctaImages['../../assets/images/callToAction-background.jpg'];

const CallToAction: React.FC = () => {
    return (
        <section
            id="join"
            className={styles.ctaSection}
        >
            {/* Background scenery */}
            {backgroundImage && (
                <img
                    src={backgroundImage}
                    alt=""
                    className={styles.backgroundImage}
                    aria-hidden="true"
                />
            )}

            {/* Darkens the background behind the content */}
            <div
                className={styles.backgroundOverlay}
                aria-hidden="true"
            ></div>

            <div className={styles.container}>
                {/* Game cover */}
                <div className={styles.coverWrapper}>
                    <div className={styles.cover}>
                        {coverImage && (
                            <img
                                src={coverImage}
                                alt="Tournament of Elements game cover featuring the eight elemental champions"
                                className={styles.coverImage}
                                loading="lazy"
                            />
                        )}
                    </div>

                    {/* Glowing circle below the cover */}
                    <div
                        className={styles.coverGlow}
                        aria-hidden="true"
                    ></div>
                </div>

                {/* Call to action content */}
                <div className={styles.content}>
                    <Divider />

                    <p className={styles.subtitle}>
                        Tournament of Elements
                    </p>

                    <h2 className={styles.title}>
                        Claim Your Glory
                    </h2>

                    <p className={styles.description}>
                        Master your element. Challenge your rivals.
                        Defend the realms. Your journey to becoming
                        an elemental champion begins here.
                    </p>

                    {/* Primary call to action */}
                    <a
                        href="#"
                        className={styles.buyButton}
                    >
                        Buy Now

                        <span
                            className={styles.arrow}
                            aria-hidden="true"
                        >
                            →
                        </span>
                    </a>

                    <p className={styles.tagline}>
                        One Element. One Destiny.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;