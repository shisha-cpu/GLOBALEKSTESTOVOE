import React from 'react';
import { User } from '../../types/user';
import styles from './UserCard.module.css';

interface UserCardProps {
  user: User;
  onClick: (user: User) => void;
}

export const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
  const handleClick = () => {
    onClick(user);
  };

  return (
    <div className={styles.card} onClick={handleClick}>
 
      <div className={styles.content}>
        <h3 className={styles.name}>{user.name}</h3>
        
        <div className={styles.contactInfo}>
          <div className={styles.contactItem}>
            <img 
              src="/phone.svg" 
              alt="Phone" 
              className={styles.contactIcon}
            />
            <span className={styles.phone}>{user.phone}</span>
          </div>
          
          <div className={styles.contactItem}>
            <img 
              src="/email.svg" 
              alt="Email" 
              className={styles.contactIcon}
            />
            <span className={styles.email}>{user.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};