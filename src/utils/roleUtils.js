// src/utils/roleUtils.js
export function hasAnyRole(userRoles, allowedRoles) {
  if (!userRoles || !allowedRoles) return false;
  return allowedRoles.some(role => userRoles.includes(role));
}
