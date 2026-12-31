import React, { useRef, useState } from 'react';
import heroBackground from '../../assets/images/hero-background.webp';
import heroTrailer from '../../assets/videos/hero-trailer.mp4';
import Divider from '../Divider/Divider';
import styles from './Hero.module.css';

// True for visitors who asked their device for less motion.
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Hero: React.FC = () => {
    // Gives direct access to the video element.
    const videoRef = useRef<HTMLVideoElement>(null);

    // Tracks whether the video is playing.
    const [isPlaying, setIsPlaying] = useState(false);

    // Plays the video if paused, otherwise pauses it.
    const toggleVideo = () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    };

    return (
        <section id="home" className={styles.hero}>
            {/* Background image and looping trailer */}
            <img
                src={heroBackground}
                alt=""
                aria-hidden="true"
                className={styles.backgroundImage}
            />

            <video
                ref={videoRef}
                src={heroTrailer}
                poster={heroBackground}
                className={styles.backgroundVideo}
                autoPlay={!prefersReducedMotion}
                loop
                muted
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                aria-hidden="true"
            />

            {/* Dark overlay so the text is readable */}
            <div className={styles.overlay} aria-hidden="true"></div>

            {/* Title and button */}
            <div className={styles.content}>
                <Divider />

                <h1 className={styles.title}>
                    <span className={styles.titleSmall}>Tournament of</span>
                    <span className={styles.titleLarge}>Elements</span>
                </h1>

                <p className={styles.tagline}>One Element. One Destiny.</p>

                <a href="#elements" className={styles.exploreButton}>
                    Explore the Tournament
                    <span aria-hidden="true">›</span>
                </a>
            </div>

            {/* Scroll indicator */}
            <a
                href="#news"
                className={styles.scrollIndicator}
                aria-label="Scroll to the latest news"
            >
                <span>Discover More</span>
                <span className={styles.scrollArrow}></span>
            </a>

            {/* Play / pause button */}
            <button
                type="button"
                className={styles.videoControl}
                onClick={toggleVideo}
                aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            >
                <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span>
            </button>
        </section>
    );
};

export default Hero;
