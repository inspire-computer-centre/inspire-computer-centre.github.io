import React, { useState } from 'react';
import { 
  COURSES_DATA, 
  Course 
} from '../data/coursesData';
import { 
  Monitor, 
  Keyboard, 
  Languages, 
  Type, 
  Calculator, 
  PieChart, 
  Briefcase, 
  FileText, 
  Table, 
  Presentation, 
  Printer, 
  GraduationCap, 
  PenTool, 
  ArrowRight, 
  Check, 
  Sparkles,
  HelpCircle
} from 'lucide-react';

interface CoursesProps {
  onSelectCourseForEnquiry: (courseName: string) => void;
}

export const Courses: React.FC<CoursesProps> = ({ onSelectCourseForEnquiry }) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = [
    'All',
    'Typing',
    'Accounting',
    'Office Suite',
    'Fundamentals',
    'Professional & Design'
  ];

  const filteredCourses = activeFilter === 'All'
    ? COURSES_DATA
    : COURSES_DATA.filter(course => course.category === activeFilter);

  // Dynamic Lucide icon lookup
  const renderCourseIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-[#F47721]" };
    switch (iconName) {
      case 'Monitor': return <Monitor {...props} />;
      case 'Keyboard': return <Keyboard {...props} />;
      case 'Languages': return <Languages {...props} />;
      case 'Type': return <Type {...props} />;
      case 'Calculator': return <Calculator {...props} />;
      case 'PieChart': return <PieChart {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'FileText': return <FileText {...props} />;
      case 'Table': return <Table {...props} />;
      case 'Presentation': return <Presentation {...props} />;
      case 'Printer': return <Printer {...props} />;
      case 'GraduationCap': return <GraduationCap {...props} />;
      case 'PenTool': return <PenTool {...props} />;
      default: return <Monitor {...props} />;
    }
  };

  return (
    <section id="courses" className="py-16 lg:py-24 bg-slate-50 relative border-t border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#F47721] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            <span>Admissions Open for All Batches</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] tracking-tight">
            Our Certified Training Courses
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Choose from 13 comprehensive, career-focused courses tailored for students, competitive exam candidates, accountants, and office personnel in Bhalki.
          </p>

          {/* Transparent Notice Note */}
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Please contact institute office or submit an enquiry for batch timings and customized syllabus schedules.</span>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                activeFilter === category
                  ? 'bg-[#071B49] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              {category === 'All' ? 'All Courses (13)' : category}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course: Course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-card-hover border border-slate-200/80 hover:border-[#F47721]/50 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Card Accent Top Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#071B49] via-[#F47721] to-[#071B49] opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header: Icon & Category Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center group-hover:bg-[#071B49] transition-colors duration-300">
                    <span className="group-hover:text-white transition-colors duration-300">
                      {renderCourseIcon(course.icon)}
                    </span>
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                    {course.category}
                  </span>
                </div>

                {/* Course Title */}
                <h3 className="text-xl font-bold text-[#071B49] group-hover:text-[#F47721] transition-colors mb-2.5">
                  {course.name}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {course.shortDesc}
                </p>

                {/* Key Syllabus Highlights */}
                <div className="space-y-2 mb-6">
                  <div className="text-xs font-semibold uppercase text-slate-400 tracking-wider">
                    Practical Training Focus:
                  </div>
                  {course.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-[#F47721] mr-1.5 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectCourseForEnquiry(course.name)}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-[#071B49] hover:bg-[#F47721] transition-all duration-200 group-hover:shadow-md"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner Prompting Enquiry */}
        <div className="mt-14 bg-gradient-to-r from-[#071B49] to-[#0A2566] text-white rounded-2xl p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-xl sm:text-2xl font-bold text-white">
              Looking for a custom combination or fast-track batch?
            </h4>
            <p className="text-sm text-slate-300 max-w-xl">
              Visit Inspire Computer Training Centre opposite Government Hospital, Bhalki or talk directly to our admission counsellors on WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre,%20I%20want%20to%20enquire%20about%20course%20batches"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#F47721] hover:bg-[#D95F0B] shadow-md transition-all text-center"
            >
              Chat on WhatsApp
            </a>
            <a
              href="tel:9845556207"
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-bold text-slate-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-center"
            >
              Call 9845556207
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
