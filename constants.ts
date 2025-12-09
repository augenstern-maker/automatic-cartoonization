import { CartoonStyle } from './types';

export const CARTOON_STYLES: CartoonStyle[] = [
  {
    id: 'pixar',
    name: '3D Animation',
    promptModifier: 'in the style of a high-quality 3D Pixar character, cute, big eyes, soft lighting, 3d render'
  },
  {
    id: 'anime',
    name: 'Japanese Anime',
    promptModifier: 'in the style of Japanese anime, vibrant colors, clean lines, studio ghibli inspired'
  },
  {
    id: 'flat',
    name: 'Flat Vector',
    promptModifier: 'in a modern flat vector art style, minimal, geometric shapes, bold solid colors'
  },
  {
    id: 'sketch',
    name: 'Pencil Sketch',
    promptModifier: 'as a hand-drawn artistic pencil sketch, rough lines, artistic shading, monochrome'
  },
  {
    id: 'clay',
    name: 'Claymation',
    promptModifier: 'in the style of claymation, plasticine texture, stop-motion look, fingerprints visible'
  },
  {
    id: 'comic',
    name: 'American Comic',
    promptModifier: 'in a vintage American comic book style, halftone dots, bold outlines, pop art aesthetic'
  },
  {
    id: 'watercolor',
    name: 'Watercolor',
    promptModifier: 'as a soft watercolor painting, artistic splashes, pastel colors, dreamy atmosphere'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    promptModifier: 'in a futuristic cyberpunk style, neon lights, glowing accents, technological elements'
  }
];

export const MAX_FILE_SIZE_MB = 5;
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];