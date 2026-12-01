
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

import ProtectedRoute from './ProtectedRoute';
import { useAuth } from '../context/AuthContext';

vi.mock('../context/AuthContext', () => ({
    useAuth: vi.fn()
}));

describe('ProtectedRoute Component', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('shows loading while authentication is loading', () => {
        useAuth.mockReturnValue({
            user: null,
            loading: true
        });

        render(
            <MemoryRouter initialEntries={['/admin']}>
                <ProtectedRoute adminOnly>
                    <h1>Admin Dashboard</h1>
                </ProtectedRoute>
            </MemoryRouter>
        );

        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    it('redirects unauthenticated users', () => {
        useAuth.mockReturnValue({
            user: null,
            loading: false
        });

        render(
            <MemoryRouter initialEntries={['/admin']}>
                <Routes>
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly>
                                <h1>Admin Dashboard</h1>
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/login" element={<h1>Login Page</h1>} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Login Page')).toBeInTheDocument();
    });

    it('blocks non-admin users', () => {
        useAuth.mockReturnValue({
            user: { name: 'Test User', role: 'user' },
            loading: false
        });

        render(
            <MemoryRouter initialEntries={['/admin']}>
                <Routes>
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly>
                                <h1>Admin Dashboard</h1>
                            </ProtectedRoute>
                        }
                    />
                    <Route path="/" element={<h1>Home Page</h1>} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Home Page')).toBeInTheDocument();
    });

    it('allows admin users to access the dashboard', () => {
        useAuth.mockReturnValue({
            user: { name: 'Admin User', role: 'admin' },
            loading: false
        });

        render(
            <MemoryRouter initialEntries={['/admin']}>
                <Routes>
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute adminOnly>
                                <h1>Admin Dashboard</h1>
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
    });
});
