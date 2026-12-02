import { UserRole } from '@/enums/user-roles';
import { UserRoleCode } from '@/enums/user-role-codes';

export const roleMap: Record<string, UserRole> = {
  [UserRoleCode.ROLE_BILLING]: UserRole.ROLE_BILLING,
  [UserRoleCode.ROLE_BILLING_ADMIN]: UserRole.ROLE_BILLING_ADMIN,
  [UserRoleCode.ROLE_TECHNICAL]: UserRole.ROLE_TECHNICAL,
  [UserRoleCode.ROLE_MASTER]: UserRole.ROLE_MASTER,
  [UserRoleCode.ROLE_DEVELOPER]: UserRole.ROLE_DEVELOPER,
  [UserRoleCode.ROLE_SUPERUSER]: UserRole.ROLE_SUPERUSER,
  [UserRoleCode.ROLE_ANALYST]: UserRole.ROLE_ANALYST,
  [UserRoleCode.ROLE_BASE]: UserRole.ROLE_BASE,
};
