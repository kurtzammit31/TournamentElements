import React from 'react';
import dividerImage from '../../assets/images/section-divider.webp';
import styles from './Divider.module.css';

// Defines the optional size of the divider.
interface DividerProps {
    small?: boolean;
}

// Gold emblem shown above section headings.
const Divider: React.FC<DividerProps> = ({ small = false }) => {
    return (
        <img
            src={dividerImage}
            alt=""
            aria-hidden="true"
            className={`${styles.divider} ${small ? styles.small : ''}`}
        />
    );
};

export default Divider;
