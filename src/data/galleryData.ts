export interface GalleryItem {
  id: string;
  title: string;
  category: 'Computer Lab' | 'Desktop Workstations' | 'Training Environment' | 'Classroom';
  imageUrl: string;
  altText: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'lab-workstations',
    title: 'Modern Computer Lab Setup',
    category: 'Computer Lab',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    altText: 'Modern computer lab with students learning on desktop workstations at Inspire Computer Training Centre Bhalki'
  },
  {
    id: 'typing-desktops',
    title: 'Individual Desktop Workstations',
    category: 'Desktop Workstations',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    altText: 'Dedicated desktop PC setups for typing and software training'
  },
  {
    id: 'practical-session',
    title: 'Hands-on Practical Training Session',
    category: 'Training Environment',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80',
    altText: 'Interactive student learning session in computer classroom'
  },
  {
    id: 'theory-room',
    title: 'Lecture & Concept Classroom',
    category: 'Classroom',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    altText: 'Classroom space for computer fundamentals and commerce coaching'
  },
  {
    id: 'lab-overview',
    title: 'Student Training Computers',
    category: 'Computer Lab',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
    altText: 'Classroom workstations configured for practical exercises'
  },
  {
    id: 'keyboard-lab',
    title: 'Typing & Data Entry Stations',
    category: 'Desktop Workstations',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    altText: 'Ergonomic typing stations for English and Kannada Nudi speed practice'
  }
];
