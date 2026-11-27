export interface GalleryItem {
  id: string;
  title: string;
  category: 'Computer Lab' | 'Desktop Workstations' | 'Training Environment' | 'Classroom';
  imageUrl: string;
  altText: string;
}

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'inspire-admission-banner',
    title: 'Admissions & Computer Training Showcase Banner',
    category: 'Computer Lab',
    imageUrl: 'images/inspire-admission-banner.jpg',
    altText: 'Inspire Computer Training Centre Bhalki official showcase banner highlighting student computer lab and certified courses'
  },
  {
    id: 'inspire-prospectus-poster',
    title: 'Comprehensive Course Prospectus & Guidance Guide',
    category: 'Training Environment',
    imageUrl: 'images/inspire-prospectus-poster.jpg',
    altText: 'Official prospectus poster detailing computer fundamentals, typing, Tally ERP 9, MS Office, and DTP works at Inspire Computer Training Centre'
  },
  {
    id: 'lab-students',
    title: 'Computer Lab & Student Workstations',
    category: 'Computer Lab',
    imageUrl: 'images/lab-students.jpg',
    altText: 'Students practicing on desktop workstations in the Inspire Computer Training Centre lab in Bhalki'
  },
  {
    id: 'classroom-faculty',
    title: 'Classroom Training by Experienced Faculty',
    category: 'Classroom',
    imageUrl: 'images/classroom-faculty.jpg',
    altText: 'Interactive computer theory and practical classroom session led by faculty at Inspire Computer Training Centre'
  },
  {
    id: 'institute-reception',
    title: 'Admission Desk & Reception',
    category: 'Training Environment',
    imageUrl: 'images/institute-reception.jpg',
    altText: 'Official counselling and reception area at Inspire Computer Training Centre Bhalki'
  },
  {
    id: 'institute-exterior',
    title: 'Institute Campus & Entrance',
    category: 'Training Environment',
    imageUrl: 'images/institute-exterior.jpg',
    altText: 'Exterior view of Inspire Computer Training Centre opposite Government Hospital in Bhalki'
  },
  {
    id: 'typing-session',
    title: 'Typing & Practical Lab Training',
    category: 'Desktop Workstations',
    imageUrl: 'images/typing-session.jpg',
    altText: 'Students undergoing hands-on typing and computer software practice at dedicated desktop stations'
  }
];
