export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const FACILITIES_DATA: Facility[] = [
  {
    id: 'experienced-faculty',
    title: 'Experienced Faculty',
    description: 'Dedicated instructors with deep subject expertise guiding every student step-by-step through software tools and keyboard skills.',
    iconName: 'Users'
  },
  {
    id: 'practical-training',
    title: 'Practical Training',
    description: '100% hands-on learning with regular exercises, real-world vouchers, typing speed tests, and individual computer time.',
    iconName: 'Laptop'
  },
  {
    id: 'modern-computer-lab',
    title: 'Modern Computer Lab',
    description: 'Well-maintained computer laboratory equipped with modern desktop workstations, high-speed connectivity, and essential software.',
    iconName: 'MonitorCheck'
  },
  {
    id: 'certificate-provided',
    title: 'Certificate Provided',
    description: 'Official institute course completion certificate issued under Vaishnavi Educational Charitable Trust upon finishing coursework.',
    iconName: 'Award'
  },
  {
    id: 'job-oriented-courses',
    title: 'Job-Oriented Courses',
    description: 'Curriculum structured around current industry, government office, and commercial market requirements to build practical employability skills.',
    iconName: 'Compass'
  }
];
