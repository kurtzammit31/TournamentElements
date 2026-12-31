import React, { useState } from 'react';
import { elements } from '../../data/element';
import backgroundImage from '../../assets/images/character-selection-background.webp';
import ElementCard from '../ElementCard/ElementCard';
import Divider from '../Divider/Divider';
import styles from './ElementSelector.module.css';

// Loads all 8 element icons so they can be found by file name.
const elementIcons = import.meta.glob<string>(
    '../../assets/icons/*-icon.webp',
    { eager: true, query: '?url', import: 'default' }
);

const ElementSelector: React.FC = () => {
    // The element currently shown in the card. Fire is selected first.
    const [selectedElement, setSelectedElement] = useState(elements[0]);

    return (
        <section id="elements" className={styles.elementSection}>
            {/* Parchment map background and fade overlay */}
            <img src={backgroundImage} alt="" aria-hidden="true" className={styles.backgroundImage} />
            <div className={styles.backgroundOverlay} aria-hidden="true"></div>

            <div className={styles.container}>
                {/* Section heading */}
                <div className={styles.heading}>
                    <Divider />
                    <p className={styles.subtitle}>Discover Your Power</p>
                    <h2 className={styles.title}>Choose Your Element</h2>
                    <p className={styles.description}>
                        Eight elements. Endless possibilities. One destiny.
                    </p>
                </div>

                {/* One button per element */}
                <div className={styles.elementGrid} role="group" aria-label="Choose an element">
                    {elements.map((element) => {
                        const isActive = selectedElement.id === element.id;

                        return (
                            <button
                                key={element.id}
                                type="button"
                                className={`${styles.elementButton} ${isActive ? styles.active : ''}`}
                                style={{ '--element-color': element.color } as React.CSSProperties}
                                onClick={() => setSelectedElement(element)}
                                onMouseEnter={() => setSelectedElement(element)}
                                onFocus={() => setSelectedElement(element)}
                                aria-pressed={isActive}
                            >
                                <img
                                    src={elementIcons[`../../assets/icons/${element.icon}`]}
                                    alt=""
                                    className={styles.elementIconImage}
                                />
                                <span className={styles.elementName}>{element.name}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Details of the selected element. The key replays the fade-in on change. */}
                <ElementCard key={selectedElement.id} element={selectedElement} />
            </div>
        </section>
    );
};

export default ElementSelector;
