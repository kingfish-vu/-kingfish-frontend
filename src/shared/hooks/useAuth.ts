import { useCallback } from 'react';
import { useAuthStore } from '../stores/authStore';
import type { User, LoginResponse } from '../types/auth.types';

/**
 * Hook providing auth state and actions.
 * Thin wrapper around the auth store for component convenience.
 */
export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isLoading = useAuthStore((s) => s.isLoading);
  const accessToken = useAuthStore((s) => s.accessToken);
  const loginAction = useAuthStore((s) => s.login);
  const logoutAction = useAuthStore((s) => s.logout);
  const setUser = useAuthStore((s) => s.setUser);
  const setLoading = useAuthStore((s) => s.setLoading);

  const login = useCallback(
    (response: LoginResponse) => {
      loginAction(response);
    },
    [loginAction],
  );

  const logout = useCallback(() => {
    logoutAction();
  }, [logoutAction]);

  const updateUser = useCallback(
    (updatedUser: User) => {
      setUser(updatedUser);
    },
    [setUser],
  );

  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!user) return false;
      return user.permissions.includes(permission as User['permissions'][number]);
    },
    [user],
  );

  const hasRole = useCallback(
    (role: User['role']): boolean => {
      if (!user) return false;
      return user.role === role;
    },
    [user],
  );

  const hasAnyRole = useCallback(
    (...roles: User['role'][]): boolean => {
      if (!user) return false;
      return roles.includes(user.role);
    },
    [user],
  );

  return {
    user,
    isAuthenticated,
    isLoading,
    accessToken,
    login,
    logout,
    updateUser,
    setLoading,
    hasPermission,
    hasRole,
    hasAnyRole,
  } as const;
}
