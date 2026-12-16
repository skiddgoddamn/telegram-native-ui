import type { Meta, StoryObj } from '@storybook/react-vite';
import { PhotoCarousel } from '../src';

const meta: Meta = { title: 'Patterns/Profile', parameters: { layout: 'centered' } };
export default meta;
type S = StoryObj;

// Local SVG data URIs only: Storybook and the kit run under a strict CSP.
const svg = (bg: string, label: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="600" height="800" fill="${bg}"/><text x="300" y="410" font-size="64" text-anchor="middle" fill="#fff" font-family="sans-serif">${label}</text></svg>`)}`;
const photos = [
  { src: svg('#2f80ed', '1'), alt: 'First photo' },
  { src: svg('#27ae60', '2'), alt: 'Second photo' },
  { src: svg('#eb5757', '3'), alt: 'Third photo' },
];

export const Carousel: S = { render: () => <div style={{ width: 320 }}><PhotoCarousel photos={photos} /></div> };
export const CarouselSinglePhoto: S = { render: () => <div style={{ width: 320 }}><PhotoCarousel photos={photos.slice(0, 1)} aspect="1/1" /></div> };
export const CarouselEmpty: S = { render: () => <div style={{ width: 320 }}><PhotoCarousel photos={[]} aspect="4/5" placeholder={<span>No photos yet</span>} /></div> };
