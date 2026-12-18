import aquarium from './delivery/cyber-aquarium.json';

export const projectDeliveries = [aquarium];

export const aquariumV09 = {
  page: '/showcase/cyber-aquarium/v09/',
  paper: '/projects/cyber-aquarium/v09/pet-seven-panel-25.4mm-a4.pdf',
};

export function getProjectDelivery(slug: string) {
  return projectDeliveries.find((delivery) => delivery.slug === slug);
}

export function hardwareGuidePath(slug: string, profile: string) {
  return `/showcase/${slug}/hardware/${profile}/r1/`;
}
