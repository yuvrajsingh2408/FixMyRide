import { useAuthContext } from '../context/AuthContext';

/**
 * Custom Hook to access Auth State
 */
export const useAuth = () => {
  return useAuthContext();
};
