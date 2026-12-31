import React from 'react';
import type { Element } from '../../types/element';
import styles from './ElementCard.module.css';

// Loads the character art and icons so they can be found by file name.
const characterImages = import.meta.glob<string>(
    '../../assets/images/*-character.webp',
    { eager: true, query: '?url', import: 'default' }
);

const elementIcons = import.meta.glob<string>(
    '../../assets/icons/*-icon.webp',
    { eager: true, query: '?url', import: 'default' }
);

// The props received from ElementSelector.
interface ElementCardProps {
    element: Element;
}

const ElementCard: React.FC<ElementCardProps> = ({ element }) => {
    const characterImage = characterImages[`../../assets/images/${element.characterImage}`];
    const iconImage = elementIcons[`../../assets/icons/${element.icon}`];

    return (
        <article
            className={styles.elementCard}
            style={{ '--element-color': element.color } as React.CSSProperties}
            aria-label={`${element.name} element details`}
        >
            {/* Element information */}
            <div className={styles.content}>
                <p className={styles.subtitle}>
                    Elemental Power — {String(element.id).padStart(2, '0')}
                </p>
                <h3 className={styles.title}>{element.name}</h3>
                <p className={styles.combatStyle}>{element.combatStyle}</p>
                <p className={styles.description}>{element.description}</p>

                <div className={styles.divider} aria-hidden="true"></div>

                {/* Abilities */}
                <div className={styles.abilities}>
                    <h4 className={styles.abilitiesTitle}>Signature Abilities</h4>

                    <ul className={styles.abilityList}>
                        {element.abilities.map((ability) => (
                            <li key={ability.id} className={styles.ability}>
                                <div className={styles.abilityIcon}>
                                    <img src={iconImage} alt="" className={styles.abilityIconImage} />
                                </div>

                                <div className={styles.abilityContent}>
                                    <h5 className={styles.abilityName}>{ability.name}</h5>
                                    <p className={styles.abilityDescription}>{ability.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Character artwork */}
            <div className={styles.characterContainer}>
                <img
                    src={characterImage}
                    alt={`${element.name} elemental warrior`}
                    className={styles.characterImage}
                    loading="lazy"
                />
                <div className={styles.characterOverlay} aria-hidden="true"></div>
            </div>

            {/* Decorative corners */}
            <span className={styles.cornerTop} aria-hidden="true"></span>
            <span className={styles.cornerBottom} aria-hidden="true"></span>
        </article>
    );
};

export default ElementCard;
