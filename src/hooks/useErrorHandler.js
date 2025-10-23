import { useCallback } from 'react';
import toast from 'react-hot-toast';

export const useErrorHandler = () => {
  const handleError = useCallback((error, customMessage) => {
    let errorMessage = customMessage || 'An unexpected error occurred';
    
    if (error instanceof Error) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    } else if (error && typeof error === 'object' && 'message' in error) {
      errorMessage = error.message;
    }

    // Log error in development
    if (import.meta.env.DEV) {
      console.error('Error handled:', error);
    }

    // Show toast notification
    toast.error(errorMessage, {
      duration: 4000,
      position: 'top-right',
    });
  }, []);

  const handleSuccess = useCallback((message) => {
    toast.success(message, {
      duration: 3000,
      position: 'top-right',
    });
  }, []);

  const handleWarning = useCallback((message) => {
    toast(message, {
      icon: '⚠️',
      duration: 3000,
      position: 'top-right',
    });
  }, []);

  const handleInfo = useCallback((message) => {
    toast(message, {
      icon: 'ℹ️',
      duration: 3000,
      position: 'top-right',
    });
  }, []);

  return {
    handleError,
    handleSuccess,
    handleWarning,
    handleInfo,
  };
};
