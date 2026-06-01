export function createPermissionFlag(feature: string, action: string): string {
  const normalizedFeature = feature.trim().toLowerCase().replace(/\s+/g, "_");
  return `${normalizedFeature}.${action}`;
}
