import React from 'react';
import { useAuthStore } from '@shared/stores/authStore';

interface PermissionGuardProps {
  children: React.ReactNode;
  permission?: string;
  permissions?: string[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  children,
  permission,
  permissions = [],
  requireAll = false,
  fallback = null,
}) => {
  const user = useAuthStore((s) => s.user);
  const userPermissions = user?.permissions ?? [];

  const requiredPermissions = permission ? [permission, ...permissions] : permissions;

  if (requiredPermissions.length === 0) {
    return <>{children}</>;
  }

  const hasAccess = requireAll
    ? requiredPermissions.every((p) => userPermissions.includes(p as never))
    : requiredPermissions.some((p) => userPermissions.includes(p as never));

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default PermissionGuard;
