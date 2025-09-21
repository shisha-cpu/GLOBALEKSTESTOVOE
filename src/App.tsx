import React, { useState } from 'react';
import { User } from './types/user';
import { UserCard } from './components/UserCard/UserCard';
import { UserModal } from './components/UserModal/UserModal';
import { SearchBar } from './components/SearchBar/SearchBar';
import { LoadingSpinner } from './components/LoadingSpinner/LoadingSpinner';
import { useUsers } from './hooks/useUsers';
import styles from './App.module.css';

function App() {
  const { users, loading, error, searchTerm, setSearchTerm } = useUsers();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  return (
    <div className={styles.app}>
      <div className={styles.container}>
   

        <SearchBar
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Search by name..."
        />

        {error && (
          <div className={styles.error}>
            <p>Error: {error}</p>
          </div>
        )}

        {loading && <LoadingSpinner />}

        {!loading && !error && users.length === 0 && (
          <div className={styles.emptyState}>
            <p>No users found{searchTerm && ` for "${searchTerm}"`}</p>
          </div>
        )}

        {!loading && !error && users.length > 0 && (
          <div className={styles.usersGrid}>
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onClick={handleUserClick}
              />
            ))}
          </div>
        )}

        <UserModal
          user={selectedUser}
          isOpen={isModalOpen}
          onClose={handleModalClose}
        />
      </div>
    </div>
  );
}

export default App;