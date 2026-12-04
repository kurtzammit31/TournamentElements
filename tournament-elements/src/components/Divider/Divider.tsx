import React from 'react';
import styles from './Divider.module.css';
 
// Load the decorative divider if available.
const dividerImages = import.meta.glob<string>(
    '../../assets/images/section-divider.png',
    { eager: true, query: '?url', import: 'default' }
);
 
const dividerImage =
    dividerImages['../../assets/images/section-divider.png'];
 
// Defines the optional size of the divider.
interface DividerProps {
    small?: boolean;
}
 
const Divider: React.FC<DividerProps> = ({ small = false }) => {
    if (!dividerImage) return null;
 
    return (
        <img
            src={dividerImage}
            alt=""
            aria-hidden="true"
            className={`${styles.divider} ${
                small ? styles.small : ''
            }`}
        />
    );
};
 
export default Divider;