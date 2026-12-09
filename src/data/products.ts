import obsidian from '../assets/obsidian.webp';
import bone from '../assets/bone.webp';
import stone from '../assets/stone.webp';
import forest from '../assets/forest.webp';
import sand from '../assets/sand.webp';
import crimson from '../assets/crimson.webp';

export type Product = {
  id: string;
  name: string;
  color: string;
  hex: string;
  accent: string;
  bg: string;
  price: number;
  img: string;
  sub: string;
};

export type CartLine = { key: string; id: string; size: string; qty: number };

export type CarouselApi = {
  go: (i: number) => void;
  step: (d: number) => void;
  tap: (i: number) => void;
};

export const PRODUCTS: Product[] = [
  { id: 'obsidian', name: 'OBSIDIAN', color: 'Washed black', hex: '#16161A', accent: '#5A5A64', bg: '#0A0A0B', price: 185, img: obsidian, sub: '500 GSM brushed-back fleece · washed black' },
  { id: 'bone', name: 'BONE', color: 'Undyed cream', hex: '#EFE7D8', accent: '#D9CDB6', bg: '#12100D', price: 185, img: bone, sub: '500 GSM brushed-back fleece · undyed cream' },
  { id: 'stone', name: 'STONE', color: 'Pigment grey', hex: '#9A9EA1', accent: '#9FA6AB', bg: '#0E1012', price: 185, img: stone, sub: '500 GSM brushed-back fleece · pigment grey' },
  { id: 'forest', name: 'FOREST', color: 'Deep forest', hex: '#1F3B2A', accent: '#3E7A4E', bg: '#0A100C', price: 185, img: forest, sub: '500 GSM brushed-back fleece · deep forest' },
  { id: 'sand', name: 'SAND', color: 'Sand beige', hex: '#C7AE8B', accent: '#C9A87C', bg: '#12100B', price: 185, img: sand, sub: '500 GSM brushed-back fleece · sand beige' },
  { id: 'crimson', name: 'CRIMSON', color: 'Crimson red', hex: '#B21E26', accent: '#C0272D', bg: '#120A0B', price: 185, img: crimson, sub: '500 GSM brushed-back fleece · crimson red' }
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const N = PRODUCTS.length;
