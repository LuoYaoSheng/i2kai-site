import aquarium from './delivery/cyber-aquarium.json';
import petPrismRelease from './delivery/pet-prism.json';

export const projectDeliveries = [aquarium];

const petPrismArtifact = `/projects/cyber-aquarium/tools/pet-prism/v${petPrismRelease.version}.html`;

export const petPrism = {
  ...petPrismRelease,
  page: '/tools/pet-prism/',
  artifact: petPrismArtifact,
  download: petPrismArtifact + '.txt',
  filename: petPrismRelease.sourcePath.split('/').at(-1),
};

export const aquariumV09 = {
  page: '/showcase/cyber-aquarium/v09/',
  paper: '/projects/cyber-aquarium/v09/pet-seven-panel-25.4mm-a4.pdf',
};

const aquariumReleaseAssets = 'https://github.com/LuoYaoSheng/i2kai-site/releases/download/aquarium-v09/';

export const aquariumCa01 = {
  version: '1.3.0',
  filename: 'cyber-aquarium-ca01-dfplayer-1.3.0.zip',
  zip: aquariumReleaseAssets + 'cyber-aquarium-ca01-dfplayer-1.3.0.zip',
  checksums: aquariumReleaseAssets + 'SHA256SUMS.txt',
  release: 'https://github.com/LuoYaoSheng/i2kai-site/releases/tag/aquarium-v09',
  guide: '/showcase/cyber-aquarium/flash/',
  variants: ['basic', 'motion', 'mp3-audio'],
};

export function getProjectDelivery(slug: string) {
  return projectDeliveries.find((delivery) => delivery.slug === slug);
}

export function hardwareGuidePath(slug: string, profile: string) {
  return `/showcase/${slug}/hardware/${profile}/r1/`;
}
