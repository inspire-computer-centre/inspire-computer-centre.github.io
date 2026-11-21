export interface Course {
  id: string;
  name: string;
  category: 'Fundamentals' | 'Typing' | 'Accounting' | 'Office Suite' | 'Professional & Design';
  shortDesc: string;
  highlights: string[];
  icon: string;
  isPopular?: boolean;
}

export const COURSES_DATA: Course[] = [
  {
    id: 'basic-computer-fundamentals',
    name: 'Basic Computer Fundamentals',
    category: 'Fundamentals',
    shortDesc: 'Comprehensive introduction to operating systems, hardware basics, file management, and internet navigation.',
    highlights: ['Computer Architecture Basics', 'Windows OS Navigation', 'Internet, Email & Digital Tools', 'Hands-on Lab Practice'],
    icon: 'Monitor',
    isPopular: true
  },
  {
    id: 'english-typing',
    name: 'English Typing',
    category: 'Typing',
    shortDesc: 'Master touch-typing on standard QWERTY keyboards with high speed, accuracy, and official formatting standards.',
    highlights: ['Touch Typing Technique', 'Speed & Accuracy Drills', 'Timed Assessment Tests', 'Official Letter & Document Typing'],
    icon: 'Keyboard',
    isPopular: true
  },
  {
    id: 'kannada-nudi-typing',
    name: 'Kannada Nudi Typing',
    category: 'Typing',
    shortDesc: 'Essential typing training in Kannada Nudi font layout for regional administrative, legal, and government documentation.',
    highlights: ['Kannada Nudi Keyboard Layout', 'Grammatical Accents & Symbols', 'Official Govt Format Typing', 'Practical Speed Exercises'],
    icon: 'Languages',
    isPopular: true
  },
  {
    id: 'hindi-typing',
    name: 'Hindi Typing',
    category: 'Typing',
    shortDesc: 'Professional Devnagari script typing for government jobs, exams, administrative offices, and publishing.',
    highlights: ['Inscript & Remington Layouts', 'Speed Development Exercises', 'Hindi Office Correspondence', 'Accuracy Practice Sheets'],
    icon: 'Type'
  },
  {
    id: 'tally-erp-9-gst',
    name: 'Tally ERP 9 with GST',
    category: 'Accounting',
    shortDesc: 'Practical accounting software training covering ledger management, voucher entry, inventory, and GST compliance.',
    highlights: ['Company & Ledger Creation', 'Voucher Entry & Invoicing', 'GST, CGST, SGST & IGST Rules', 'Balance Sheet & P&L Reports'],
    icon: 'Calculator'
  },
  {
    id: 'tally-prime',
    name: 'Tally Prime',
    category: 'Accounting',
    shortDesc: 'Modernized business accounting, e-invoicing, GST filing, and financial reporting with the latest Tally Prime version.',
    highlights: ['Modern Tally Prime Interface', 'GST Return Filing & E-Way Bills', 'Inventory & Stock Management', 'Financial Auditing Basics'],
    icon: 'PieChart',
    isPopular: true
  },
  {
    id: 'ms-office',
    name: 'MS Office',
    category: 'Office Suite',
    shortDesc: 'Complete office productivity suite covering Word, Excel, PowerPoint, and Outlook for standard business and academic tasks.',
    highlights: ['Core Productivity Tools', 'Professional Business Docs', 'Spreadsheet Fundamentals', 'Modern Slide Presentations'],
    icon: 'Briefcase',
    isPopular: true
  },
  {
    id: 'ms-word-2019',
    name: 'MS Word 2019',
    category: 'Office Suite',
    shortDesc: 'Advanced document formatting, official correspondence, reports, mail merge, tables, and typography in MS Word 2019.',
    highlights: ['Document Layout & Formatting', 'Mail Merge & Labels', 'Tables, Headers & Footers', 'Official Letterheads & Reports'],
    icon: 'FileText'
  },
  {
    id: 'ms-excel-2019',
    name: 'MS Excel 2019',
    category: 'Office Suite',
    shortDesc: 'In-depth spreadsheet mastery featuring formula calculations, data analysis, charts, conditional formatting, and sorting.',
    highlights: ['Formulas & Mathematical Functions', 'Data Tables & Pivot Charts', 'Conditional Formatting', 'Business Data Analysis'],
    icon: 'Table'
  },
  {
    id: 'ms-powerpoint-2019',
    name: 'MS PowerPoint 2019',
    category: 'Office Suite',
    shortDesc: 'Create compelling visual presentations with custom slide masters, animations, transitions, and multimedia elements.',
    highlights: ['Slide Design & Layouts', 'Transitions & Smart Animations', 'Infographics & Chart Embeds', 'Professional Presentation Delivery'],
    icon: 'Presentation'
  },
  {
    id: 'dtp-work',
    name: 'DTP Work',
    category: 'Professional & Design',
    shortDesc: 'Desktop Publishing training for print media, page layout, project work, book typesetting, and commercial printing.',
    highlights: ['PageMaker & InDesign Basics', 'Photoshop Image Editing', 'Book & Question Paper Design', 'Commercial Print Setup'],
    icon: 'Printer',
    isPopular: true
  },
  {
    id: 'commerce-coaching',
    name: 'Commerce Coaching',
    category: 'Professional & Design',
    shortDesc: 'Academic and practical commerce guidance covering core bookkeeping principles, commerce fundamentals, and practical business math.',
    highlights: ['Accounting Fundamentals', 'Journal & Ledger Principles', 'Financial Statement Analysis', 'Commerce Exam Guidance'],
    icon: 'GraduationCap'
  },
  {
    id: 'shorthand-stenographer',
    name: 'Shorthand (Stenographer)',
    category: 'Professional & Design',
    shortDesc: 'Specialized phonetic shorthand writing training for aspiring court reporters, administrative assistants, and stenographer exams.',
    highlights: ['Phonetic Stroke System', 'Speed Dictation Practice', 'Transcription & Grammar Rules', 'Stenographer Exam Preparation'],
    icon: 'PenTool'
  }
];
