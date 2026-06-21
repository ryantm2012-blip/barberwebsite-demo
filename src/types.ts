export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: 'hair' | 'beard' | 'package';
  description: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'fades' | 'beard' | 'interior' | 'styles';
  imageUrl: string;
  photographer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  role: string;
  avatar: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface BookingDetails {
  fullName: string;
  phone: string;
  email: string;
  serviceId: string;
  date: string;
  time: string;
  notes: string;
}

