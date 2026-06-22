import { describe, expect, it } from 'vitest';

import styles from '../../../public/assets/css/styles.css?raw';

const requiredXintraAssets = [
  'icon-fonts/RemixIcons/fonts/remixicon.woff2',
  'icon-fonts/bootstrap-icons/icons/font/fonts/bootstrap-icons.woff2',
  'icon-fonts/tabler-icons/webfont/fonts/tabler-icons.woff2',
  'images/brand-logos/desktop-logo.png',
  'images/brand-logos/desktop-dark.png',
  'images/brand-logos/desktop-white.png',
  'images/brand-logos/toggle-logo.png',
  'images/brand-logos/toggle-dark.png',
  'images/brand-logos/toggle-white.png',
  'images/media/loader.svg',
  'images/flags/us_flag.jpg',
  'images/ecommerce/png/30.png',
  'images/faces/1.jpg',
] as const;

const requiredAssetModules = import.meta.glob(
  [
    '../../../public/assets/icon-fonts/RemixIcons/fonts/remixicon.woff2',
    '../../../public/assets/icon-fonts/bootstrap-icons/icons/font/fonts/bootstrap-icons.woff2',
    '../../../public/assets/icon-fonts/tabler-icons/webfont/fonts/tabler-icons.woff2',
    '../../../public/assets/images/brand-logos/desktop-logo.png',
    '../../../public/assets/images/brand-logos/desktop-dark.png',
    '../../../public/assets/images/brand-logos/desktop-white.png',
    '../../../public/assets/images/brand-logos/toggle-logo.png',
    '../../../public/assets/images/brand-logos/toggle-dark.png',
    '../../../public/assets/images/brand-logos/toggle-white.png',
    '../../../public/assets/images/media/loader.svg',
    '../../../public/assets/images/flags/us_flag.jpg',
    '../../../public/assets/images/ecommerce/png/30.png',
    '../../../public/assets/images/faces/1.jpg',
  ],
  {
    query: '?url',
  },
);
const publicAssetPaths = new Set(
  Object.keys(requiredAssetModules).map((asset) => asset.replace(/^.*\/public\/assets\//, '')),
);

describe('Xintra public asset contract', () => {
  it('keeps browser-requested Xintra fonts and images available from public/assets', () => {
    for (const asset of requiredXintraAssets) {
      expect(publicAssetPaths.has(asset), asset).toBe(true);
    }
  });

  it('keeps icon font CSS URLs requestable by Vite instead of encoded as fallback paths', () => {
    const encodedIconFontUrls =
      styles.match(/url\(["'][^"']*icon-fonts[^"']*%3F[^"']*/g) ?? [];

    expect(encodedIconFontUrls).toEqual([]);
  });
});
