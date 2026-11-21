export interface DtpService {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const DTP_SERVICES_DATA: DtpService[] = [
  {
    id: 'college-project-work',
    title: 'College Project Work',
    description: 'Professional layout, thesis typesetting, bibliography formatting, and binding-ready documentation for degree and diploma projects.',
    iconName: 'GraduationCap'
  },
  {
    id: 'book-works',
    title: 'Book Works',
    description: 'Complete publication typesetting, multi-chapter page layout, index creation, and proofing for books and literature.',
    iconName: 'BookOpen'
  },
  {
    id: 'question-paper-typing',
    title: 'Question Paper Typing',
    description: 'Secure, clean, and accurately formatted typing for school, college, and coaching exam papers with formulas and diagrams.',
    iconName: 'FileCheck'
  },
  {
    id: 'page-maker',
    title: 'Page Maker',
    description: 'Standard desktop publishing software workflow for brochures, pamphlets, regional text formatting, and traditional print design.',
    iconName: 'Layout'
  },
  {
    id: 'adobe-indesign',
    title: 'Adobe InDesign',
    description: 'Modern vector-accurate publication design for magazines, multi-page brochures, catalogs, and high-resolution print ready PDFs.',
    iconName: 'Layers'
  },
  {
    id: 'printing-and-scanning',
    title: 'Printing and Scanning',
    description: 'High-speed document printing, color printing, optical scanning, PDF digitization, and archival document preparation.',
    iconName: 'Printer'
  },
  {
    id: 'page-setup-and-layout',
    title: 'Page Setup and Layout',
    description: 'Precision margin adjustments, bleeds, grid alignments, multi-column setups, and prepress prep for print houses.',
    iconName: 'Maximize2'
  },
  {
    id: 'design-work',
    title: 'Design Work',
    description: 'Creative design for banners, invitations, business cards, letterheads, certificates, and institutional stationery.',
    iconName: 'Palette'
  },
  {
    id: 'office-work',
    title: 'Office Work',
    description: 'Administrative documentation, official notices, circulars, tabular records, spreadsheet formatting, and data compilation.',
    iconName: 'Briefcase'
  },
  {
    id: 'photoshop',
    title: 'Photoshop',
    description: 'Photo retouching, image color correction, background extraction, passport size photos, and graphics composition.',
    iconName: 'Image'
  }
];
