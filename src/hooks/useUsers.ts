import { useState, useEffect } from 'react';
import { User } from '../types/user';
import { usersApi } from '../services/api';
import { useDebounce } from './useDebounce';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const data = await usersApi.getUsers(
          debouncedSearchTerm.trim() || undefined
        );
        setUsers(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [debouncedSearchTerm]);

  return {
    users,
    loading,
    error,
    searchTerm,
    setSearchTerm
  };
};