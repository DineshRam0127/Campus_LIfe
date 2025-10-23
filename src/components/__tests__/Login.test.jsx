import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Login from '../Login';
import { AuthProvider } from '../../context/AuthContext';

const MockedLogin = () => (
  <AuthProvider>
    <Login />
  </AuthProvider>
);

describe('Login Component', () => {
  it('renders login form', () => {
    render(<MockedLogin />);
    
    expect(screen.getByText('Campus Life')).toBeInTheDocument();
    expect(screen.getByText('College Management System')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@campus.edu')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('••••••••')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('shows validation errors for empty fields', async () => {
    render(<MockedLogin />);
    
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
      expect(screen.getByText('Password is required')).toBeInTheDocument();
    });
  });

  it('shows validation error for invalid email', async () => {
    render(<MockedLogin />);
    
    const emailInput = screen.getByPlaceholderText('you@campus.edu');
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid email format')).toBeInTheDocument();
    });
  });

  it('shows validation error for short password', async () => {
    render(<MockedLogin />);
    
    const emailInput = screen.getByPlaceholderText('you@campus.edu');
    const passwordInput = screen.getByPlaceholderText('••••••••');
    const submitButton = screen.getByRole('button', { name: /sign in/i });
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: '123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();
    });
  });

  it('displays demo credentials', () => {
    render(<MockedLogin />);
    
    expect(screen.getByText('Demo Credentials:')).toBeInTheDocument();
    expect(screen.getByText(/admin@campus\.edu/)).toBeInTheDocument();
    expect(screen.getByText(/student@campus\.edu/)).toBeInTheDocument();
  });
});
