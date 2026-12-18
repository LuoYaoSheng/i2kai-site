import aquarium from './delivery/cyber-aquarium.json';

export const projectDeliveries = [aquarium];

const aquariumV09Assets = 'https://github.com/LuoYaoSheng/i2kai-site/releases/download/aquarium-v09';
export const aquariumV09 = {
  page: '/showcase/cyber-aquarium/v09/',
  release: 'https://github.com/LuoYaoSheng/i2kai-site/releases/tag/aquarium-v09',
  video: aquariumV09Assets + '/aquarium-v09.mp4',
  paper: aquariumV09Assets + '/pet-seven-panel-25.4mm-a4.pdf',
  checksums: aquariumV09Assets + '/SHA256SUMS.txt',
};

export function getProjectDelivery(slug: string) {
  return projectDeliveries.find((delivery) => delivery.slug === slug);
}

export function hardwareGuidePath(slug: string, profile: string) {
  return `/showcase/${slug}/hardware/${profile}/r1/`;
}
