import aquarium from './delivery/cyber-aquarium.json';

export const projectDeliveries = [aquarium];

export function getProjectDelivery(slug: string) {
  return projectDeliveries.find((delivery) => delivery.slug === slug);
}

export function hardwareGuidePath(slug: string, profile: string) {
  return `/showcase/${slug}/hardware/${profile}/r1/`;
}
