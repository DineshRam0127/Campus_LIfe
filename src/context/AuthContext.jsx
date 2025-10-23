import { createContext, useContext, useEffect } from 'react';
import { useAuthStore, useNotificationStore } from '../store/useStore';
import { useErrorHandler } from '../hooks/useErrorHandler';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const { user, isAuthenticated, login, logout, loading } = useAuthStore();
  const { fetchNotifications } = useNotificationStore();
  const { handleError } = useErrorHandler();

  // Fetch notifications when user is authenticated
  useEffect(() => {
    if (user && isAuthenticated) {
      fetchNotifications(user.id).catch(handleError);
    }
  }, [user, isAuthenticated, fetchNotifications, handleError]);

  const contextValue = {
    user,
    isAuthenticated,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
