import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';

const meta: Meta = { title: 'Patterns/Doodle wallpaper', parameters: { layout: 'padded' } };
export default meta;

const dots = (c: string) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='10' cy='10' r='3' fill='${c}'/%3E%3Ccircle cx='30' cy='30' r='3' fill='${c}'/%3E%3C/svg%3E")`;
const box: CSSProperties = { height: 220, borderRadius: 12 };

export const Default: StoryObj = { render: () => <div className="tnu-wallpaper-doodle" style={box} /> };

export const OwnPattern: StoryObj = {
  name: 'Own pattern via CSS variables',
  render: () => (
    <div className="tnu-wallpaper-doodle" style={{ ...box, '--tnu-wallpaper-tile': dots('%23ff7a00'), '--tnu-wallpaper-tile-dark': dots('%23ffffff'), '--tnu-wallpaper-size': '40px' } as CSSProperties} />
  ),
};
