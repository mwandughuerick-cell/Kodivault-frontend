export const ROLE_OPTIONS = [
  { value: "tenant", label: "Tenant" },
  { value: "landlord", label: "Landlord" },
  { value: "admin", label: "Admin" }
];

export function getDashboardPathForRole(role) {
  if (role === "tenant") {
    return "/tenant-dashboard";
  }

  if (role === "landlord") {
    return "/landlord-dashboard";
  }

  if (role === "admin") {
    return "/admin-dashboard";
  }

  return "/login";
}
