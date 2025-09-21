import React, { useEffect } from 'react';
import { User } from '../../types/user';
import styles from './UserModal.module.css';

interface UserModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
}

export const UserModal: React.FC<UserModalProps> = ({ user, isOpen, onClose }) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose}>
          <svg width="40" height="40" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 5L5 15" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5 5L15 15" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        
        <div className={styles.header}>
          <h2 className={styles.userName}>{user.name}</h2>
        </div>

        <div className={styles.infoTable}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Телефон:</span>
            <span className={styles.infoValue}>{user.phone}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Почта:</span>
            <span className={styles.infoValue}>{user.email}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Дата приема:</span>
            <span className={styles.infoValue}>{user.hire_date}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Должность:</span>
            <span className={styles.infoValue}>{user.position_name}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Подразделение:</span>
            <span className={styles.infoValue}>{user.department}</span>
          </div>
        </div>

        <div className={styles.additionalInfo}>
          <h3 className={styles.additionalTitle}>Дополнительная информация:</h3>
          <p className={styles.additionalText}>
            Разработчики используют текст в качестве заполнителя макта страницы. 
            Разработчики используют текст в качестве заполнителя макта страницы.
          </p>
        </div>
      </div>
    </div>
  );
};