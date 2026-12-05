import React from 'react';
import Divider from '../Divider/Divider';
import styles from './GameModes.module.css';

// Load game mode artwork if available.
const gameModeImages = import.meta.glob<string>(
    '../../assets/images/*-battle.jpg',
    { eager: true, query: '?url', import: 'default' }
);

const pvpImage =
    gameModeImages['../../assets/images/pvp-battle.jpg'];

const pveImage =
    gameModeImages['../../assets/images/pve-battle.jpg'];

// Reuses the background pattern from the Latest News section.
const backgroundImages = import.meta.glob<string>(
    '../../assets/images/news-background.jpg',
    { eager: true, query: '?url', import: 'default' }
);

const backgroundImage =
    backgroundImages['../../assets/images/news-background.jpg'];

const GameModes: React.FC = () => {
    return (
        <section
            id="game-modes"
            className={styles.gameModesSection}
        >
            {/* Background pattern */}
            {backgroundImage && (
                <img
                    src={backgroundImage}
                    alt=""
                    className={styles.backgroundImage}
                    aria-hidden="true"
                />
            )}

            {/* Blends the pattern into the surrounding sections */}
            <div
                className={styles.backgroundOverlay}
                aria-hidden="true"
            ></div>

            <div className={styles.container}>
                {/* Section heading */}
                <div className={styles.heading}>
                    <Divider />

                    <p className={styles.subtitle}>
                        Two Paths. One Destiny.
                    </p>

                    <h2 className={styles.title}>
                        Choose Your Battle
                    </h2>

                    <p className={styles.description}>
                        Challenge your rivals or unite against
                        the forces threatening the realms.
                    </p>
                </div>

                {/* Game mode cards */}
                <div className={styles.modesGrid}>
                    {/* PvP Game Mode */}
                    <article
                        className={`${styles.modeCard} ${styles.pvpCard}`}
                    >
                        <div className={styles.modeFrame}>
                            <div className={styles.modeInner}>
                                {/* Mode artwork */}
                                <div className={styles.imageContainer}>
                                    {pvpImage && (
                                        <img
                                            src={pvpImage}
                                            alt="Two elemental warriors fighting in an arena"
                                            className={styles.modeImage}
                                            loading="lazy"
                                        />
                                    )}

                                    
                                </div>

                                {/* Mode information */}
                                <div className={styles.modeContent}>
                                    <span className={styles.modeLabel}>
                                        Player vs Player
                                    </span>

                                    <h3 className={styles.modeTitle}>
                                        The Tournament
                                    </h3>

                                    <p className={styles.modeDescription}>
                                        Enter the arena, master your element
                                        and defeat your opponents in intense
                                        knockout tournaments. Fight your way
                                        to the final and claim your place
                                        as champion.
                                    </p>

                                    <div className={styles.features}>
                                        <span>1v1 Combat</span>
                                        <span>Knockout Tournaments</span>
                                        <span>Competitive Battles</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>

                    {/* PvE Game Mode */}
                    <article
                        className={`${styles.modeCard} ${styles.pveCard}`}
                    >
                        <div className={styles.modeFrame}>
                            <div className={styles.modeInner}>
                                {/* Mode artwork */}
                                <div className={styles.imageContainer}>
                                    {pveImage && (
                                        <img
                                            src={pveImage}
                                            alt="Elemental warriors defending a realm from invading enemies"
                                            className={styles.modeImage}
                                            loading="lazy"
                                        />
                                    )}

                                    
                                </div>

                                {/* Mode information */}
                                <div className={styles.modeContent}>
                                    <span className={styles.modeLabel}>
                                        Player vs Environment
                                    </span>

                                    <h3 className={styles.modeTitle}>
                                        Realm Defence
                                    </h3>

                                    <p className={styles.modeDescription}>
                                        Unite with fellow elemental warriors
                                        and defend the realms against waves
                                        of invading enemies. Combine your
                                        abilities, protect your allies and
                                        stand together against the darkness.
                                    </p>

                                    <div className={styles.features}>
                                        <span>Cooperative Combat</span>
                                        <span>Enemy Waves</span>
                                        <span>Realm Protection</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default GameModes;