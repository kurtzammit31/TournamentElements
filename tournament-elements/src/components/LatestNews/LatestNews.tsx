import React from 'react';
import backgroundImage from '../../assets/images/news-background.jpg';
import tournamentImage from '../../assets/images/news-tournament.jpg';
import updateImage from '../../assets/images/news-update.jpg';
import arenaImage from '../../assets/images/news-arena.jpg';
import abilitiesImage from '../../assets/images/news-abilities.jpg';
import eventImage from '../../assets/images/news-event.jpg';
import Divider from '../Divider/Divider';
import styles from './LatestNews.module.css';

// The news articles. The first one is shown as the large featured card.
const articles = [
    {
        category: 'Tournament',
        tagClass: styles.tagTournament,
        date: 'Dec 3, 2026',
        title: 'The Elemental Tournament Kicks Off This Month',
        excerpt: 'Prepare your champion. The official tournament begins soon with new rewards, challenges and ranked matches.',
        image: tournamentImage
    },
    {
        category: 'Update',
        tagClass: styles.tagUpdate,
        date: 'Nov 18, 2026',
        title: 'Void Balance Update Now Live',
        image: updateImage
    },
    {
        category: 'Content',
        tagClass: styles.tagContent,
        date: 'Oct 7, 2026',
        title: 'New Arena: Skyhold Revealed',
        image: arenaImage
    },
    {
        category: 'Gameplay',
        tagClass: styles.tagGameplay,
        date: 'Sep 25, 2026',
        title: 'Elemental Abilities Rework',
        image: abilitiesImage
    },
    {
        category: 'Event',
        tagClass: styles.tagEvent,
        date: 'Sep 10, 2026',
        title: 'Pre-Season Event: Claim Exclusive Rewards',
        image: eventImage
    }
];

const LatestNews: React.FC = () => {
    return (
        <section id="news" className={styles.newsSection}>
            {/* Background pattern and fade overlay */}
            <img src={backgroundImage} alt="" aria-hidden="true" className={styles.backgroundImage} />
            <div className={styles.backgroundOverlay} aria-hidden="true"></div>

            <div className={styles.container}>
                {/* Section heading */}
                <div className={styles.heading}>
                    <Divider />
                    <p className={styles.subtitle}>Stay Updated</p>
                    <h2 className={styles.title}>Latest News</h2>
                    <p className={styles.description}>
                        Announcements, updates and everything happening in the tournament.
                    </p>
                </div>

                {/* News cards */}
                <div className={styles.newsGrid}>
                    {articles.map((article, index) => {
                        const isFeatured = index === 0;

                        return (
                            <a
                                key={article.title}
                                href="#"
                                className={`${styles.newsCard} ${isFeatured ? styles.featured : ''}`}
                            >
                                <img src={article.image} alt="" className={styles.newsImage} loading="lazy" />
                                <div className={styles.overlay} aria-hidden="true"></div>

                                <div className={styles.newsContent}>
                                    <span className={`${styles.category} ${article.tagClass}`}>
                                        {article.category}
                                    </span>
                                    <p className={styles.date}>{article.date}</p>
                                    <h3 className={styles.newsTitle}>{article.title}</h3>

                                    {/* Only the featured card shows an excerpt and button */}
                                    {isFeatured && (
                                        <>
                                            <p className={styles.excerpt}>{article.excerpt}</p>
                                            <span className={styles.readMore}>
                                                Read More <span aria-hidden="true">→</span>
                                            </span>
                                        </>
                                    )}
                                </div>
                            </a>
                        );
                    })}
                </div>

                {/* View all news button */}
                <div className={styles.viewAll}>
                    <button type="button" className={styles.viewAllButton}>
                        View All News <span aria-hidden="true">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default LatestNews;
