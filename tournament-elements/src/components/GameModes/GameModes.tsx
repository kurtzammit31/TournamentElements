import React from 'react';
import backgroundImage from '../../assets/images/news-background.webp';
import pvpImage from '../../assets/images/pvp-battle.webp';
import pveImage from '../../assets/images/pve-battle.webp';
import Divider from '../Divider/Divider';
import styles from './GameModes.module.css';

// The two game modes. 
const modes = [
    {
        themeClass: styles.pvpCard,
        label: 'Player vs Player',
        title: 'The Tournament',
        description: 'Enter the arena, master your element and defeat your opponents in intense knockout tournaments. Fight your way to the final and claim your place as champion.',
        features: ['1v1 Combat', 'Knockout Tournaments', 'Competitive Battles'],
        image: pvpImage,
        imageAlt: 'Two elemental warriors fighting in an arena'
    },
    {
        themeClass: styles.pveCard,
        label: 'Player vs Environment',
        title: 'Realm Defence',
        description: 'Unite with fellow elemental warriors and defend the realms against waves of invading enemies. Combine your abilities, protect your allies and stand together against the darkness.',
        features: ['Cooperative Combat', 'Enemy Waves', 'Realm Protection'],
        image: pveImage,
        imageAlt: 'Elemental warriors defending a realm from invading enemies'
    }
];

const GameModes: React.FC = () => {
    return (
        <section id="game-modes" className={styles.gameModesSection}>
            {/* Background pattern and fade overlay */}
            <img src={backgroundImage} alt="" aria-hidden="true" className={styles.backgroundImage} />
            <div className={styles.backgroundOverlay} aria-hidden="true"></div>

            <div className={styles.container}>
                {/* Section heading */}
                <div className={styles.heading}>
                    <Divider />
                    <p className={styles.subtitle}>Two Paths. One Destiny.</p>
                    <h2 className={styles.title}>Choose Your Battle</h2>
                    <p className={styles.description}>
                        Challenge your rivals or unite against the forces threatening the realms.
                    </p>
                </div>

                {/* One card per game mode */}
                <div className={styles.modesGrid}>
                    {modes.map((mode) => (
                        <article key={mode.title} className={`${styles.modeCard} ${mode.themeClass}`}>
                            {/* Frame = coloured border with cut corners, Inner = card content */}
                            <div className={styles.modeFrame}>
                                <div className={styles.modeInner}>
                                    <div className={styles.imageContainer}>
                                        <img
                                            src={mode.image}
                                            alt={mode.imageAlt}
                                            className={styles.modeImage}
                                            loading="lazy"
                                        />
                                    </div>

                                    <div className={styles.modeContent}>
                                        <span className={styles.modeLabel}>{mode.label}</span>
                                        <h3 className={styles.modeTitle}>{mode.title}</h3>
                                        <p className={styles.modeDescription}>{mode.description}</p>

                                        <div className={styles.features}>
                                            {mode.features.map((feature) => (
                                                <span key={feature}>{feature}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GameModes;
