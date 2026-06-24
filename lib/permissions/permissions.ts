export type AppRole = "owner_admin" | "supervisor" | "cashier" | "chef";

export const permissions = {
  owner_admin: [
    "dashboard.view",
    "restaurant.manage",
    "staff.manage",
    "roles.view",
    "settings.view",
    "audit.view",
    "menu.manage",
  ],
  supervisor: [
    "dashboard.view",
    "menu.view",
  ],
  cashier: [
    "dashboard.view",
  ],
  chef: [
    "kitchen.view",
    "menu.view",
  ],
} satisfies Record<AppRole, string[]>;

export function hasPermission(
  role: AppRole | null | undefined,
  permission: string
) {
  if (!role) return false;
  return permissions[role]?.includes(permission) ?? false;
}

export function hasAnyPermission(
  role: AppRole | null | undefined,
  permissionList: string[]
) {
  return permissionList.some((permission) => hasPermission(role, permission));
}