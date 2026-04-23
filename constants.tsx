
import { Artwork } from './types';

export const ART_CATEGORIES = [
  'All',
  'Painting',
  'Sketch',
  'Digital Art',
  'Photography',
  'Sculpture'
];

export const INITIAL_ARTWORKS: Artwork[] = [
  {
    id: '1',
    title: 'Ethereal Whispers',
    artist: 'Elena Rossi',
    description: 'A captivating abstract piece exploring the boundary between dreams and reality.',
    category: 'Painting',
    price: 95000,
    imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=800&q=80',
    availability: 'available',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Midnight Serenade',
    artist: 'Marcus Thorne',
    description: 'A dark yet vibrant digital composition representing urban isolation.',
    category: 'Digital Art',
    price: 35000,
    imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=80',
    availability: 'available',
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Gilded Silence',
    artist: 'Sophia Chen',
    description: 'Fine charcoal sketch highlighting the intricate details of a classic bust.',
    category: 'Sketch',
    price: 25000,
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    availability: 'available',
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: 'Neon Horizon',
    artist: 'Liam Volt',
    description: 'Futuristic landscape shot using long exposure techniques.',
    category: 'Photography',
    price: 65000,
    imageUrl: 'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=800&q=80',
    availability: 'available',
    createdAt: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Veridian Flux',
    artist: 'Aria Green',
    description: 'Organic forms merging in a textured oil on canvas masterpiece.',
    category: 'Painting',
    price: 155000,
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
    availability: 'available',
    createdAt: new Date().toISOString()
  }
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
