import React from 'react';
import styles from './LatestNews.module.css';
import Divider from '../Divider/Divider';

// Load news artwork if available.
const newsImages = import.meta.glob<string>(
    '../../assets/images/news-*.jpg',
    { eager: true, query: '?url', import: 'default' }
);

const backgroundImage =
    newsImages['../../assets/images/news-background.jpg'];

const tournamentImage =
    newsImages['../../assets/images/news-tournament.jpg'];

const updateImage =
    newsImages['../../assets/images/news-update.jpg'];

const arenaImage =
    newsImages['../../assets/images/news-arena.jpg'];

const abilitiesImage =
    newsImages['../../assets/images/news-abilities.jpg'];

const eventImage =
    newsImages['../../assets/images/news-event.jpg'];

const LatestNews: React.FC = () => {
    return (
        <section
            
            id="news"
            className={styles.newsSection}
        >
            {/* Background artwork */}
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
                        Stay Updated
                    </p>

                    <h2 className={styles.title}>
                        Latest News
                    </h2>

                    <p className={styles.description}>
                        Announcements, updates and everything
                        happening in the tournament.
                    </p>
                </div>

                {/* News articles */}
                <div className={styles.newsGrid}>
                    {/* Featured article */}
                    <a
                        href="#"
                        className={`${styles.newsCard} ${styles.featured}`}
                    >
                        {tournamentImage && (
                            <img
                                src={tournamentImage}
                                alt=""
                                className={styles.newsImage}
                                loading="lazy"
                            />
                        )}

                        <div
                            className={styles.overlay}
                            aria-hidden="true"
                        ></div>

                        <div className={styles.newsContent}>
                            <span className={`${styles.category} ${styles.tagTournament}`}>
                                Tournament
                            </span>

                            <p className={styles.date}>
                                Dec 3, 2026
                            </p>

                            <h3 className={styles.newsTitle}>
                                The Elemental Tournament
                                Kicks Off This Month
                            </h3>

                            <p className={styles.excerpt}>
                                Prepare your champion. The official
                                tournament begins soon with new rewards,
                                challenges and ranked matches.
                            </p>

                            <span className={styles.readMore}>
                                Read More
                                <span aria-hidden="true">→</span>
                            </span>
                        </div>
                    </a>

                    {/* Article 2 */}
                    <a
                        href="#"
                        className={styles.newsCard}
                    >
                        {updateImage && (
                            <img
                                src={updateImage}
                                alt=""
                                className={styles.newsImage}
                                loading="lazy"
                            />
                        )}

                        <div
                            className={styles.overlay}
                            aria-hidden="true"
                        ></div>

                        <div className={styles.newsContent}>
                            <span className={`${styles.category} ${styles.tagUpdate}`}>
                                Update
                            </span>

                            <p className={styles.date}>
                                Nov 18, 2026
                            </p>

                            <h3 className={styles.newsTitle}>
                                Void Balance Update Now Live
                            </h3>
                        </div>
                    </a>

                    {/* Article 3 */}
                    <a
                        href="#"
                        className={styles.newsCard}
                    >
                        {arenaImage && (
                            <img
                                src={arenaImage}
                                alt=""
                                className={styles.newsImage}
                                loading="lazy"
                            />
                        )}

                        <div
                            className={styles.overlay}
                            aria-hidden="true"
                        ></div>

                        <div className={styles.newsContent}>
                            <span className={`${styles.category} ${styles.tagContent}`}>
                                Content
                            </span>

                            <p className={styles.date}>
                                Oct 7, 2026
                            </p>

                            <h3 className={styles.newsTitle}>
                                New Arena: Skyhold Revealed
                            </h3>
                        </div>
                    </a>

                    {/* Article 4 */}
                    <a
                        href="#"
                        className={styles.newsCard}
                    >
                        {abilitiesImage && (
                            <img
                                src={abilitiesImage}
                                alt=""
                                className={styles.newsImage}
                                loading="lazy"
                            />
                        )}

                        <div
                            className={styles.overlay}
                            aria-hidden="true"
                        ></div>

                        <div className={styles.newsContent}>
                            <span className={`${styles.category} ${styles.tagGameplay}`}>
                                Gameplay
                            </span>

                            <p className={styles.date}>
                                Sep 25, 2026
                            </p>

                            <h3 className={styles.newsTitle}>
                                Elemental Abilities Rework
                            </h3>
                        </div>
                    </a>

                    {/* Article 5 */}
                    <a
                        href="#"
                        className={styles.newsCard}
                    >
                        {eventImage && (
                            <img
                                src={eventImage}
                                alt=""
                                className={styles.newsImage}
                                loading="lazy"
                            />
                        )}

                        <div
                            className={styles.overlay}
                            aria-hidden="true"
                        ></div>

                        <div className={styles.newsContent}>
                            <span className={`${styles.category} ${styles.tagEvent}`}>
                                Event
                            </span>

                            <p className={styles.date}>
                                Sep 10, 2026
                            </p>

                            <h3 className={styles.newsTitle}>
                                Pre-Season Event: Claim
                                Exclusive Rewards
                            </h3>
                        </div>
                    </a>
                </div>

                {/* View all news button */}
                <div className={styles.viewAll}>
                    <a
                        href="#"
                        className={styles.viewAllButton}
                    >
                        View All News
                        <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default LatestNews;