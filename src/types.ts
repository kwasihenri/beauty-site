export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  category: 'Hair' | 'Skin' | 'Nails' | 'Wellness';
  image: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  avatar: string;
}
