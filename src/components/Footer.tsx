import React from 'react';
import { MapPin, Phone, MessageCircle, ArrowUp, Sparkles, Building2 } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';

interface FooterProps {
  onSelectCourse: (courseName: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCourse }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const seoKeywords = [
    'Inspire Computer Training Centre Bhalki',
    'Computer Training Centre in Bhalki',
    'Computer Classes in Bhalki',
    'Computer Institute in Bhalki',
    'MS Office Classes in Bhalki',
    'Tally Classes in Bhalki',
    'English Typing Classes in Bhalki',
    'Kannada Nudi Typing Classes in Bhalki',
    'Computer Courses in Bhalki',
    'DTP Work in Bhalki'
  ];

  return (
    <footer className="bg-[#040E26] text-white pt-16 pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Institute Branding */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-14 rounded-xl bg-black p-1 border border-white/20 flex items-center justify-center shadow-md overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/inspire-logo.jpg`}
                  alt="Inspire Computer Training Centre Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block">
                  INSPIRE
                </span>
                <span className="text-xs text-[#F47721] font-bold uppercase tracking-wider block">
                  Computer Training Centre
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Tagline: <strong className="text-white italic">"Learn Today, Lead Tomorrow."</strong>
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              Managed under <strong className="text-slate-200">Vaishnavi Educational Charitable Trust</strong>. Dedicated to providing certified practical computer literacy, multi-language typing, Tally accounting, and desktop publishing in Bhalki, Karnataka.
            </p>

            <div className="pt-2 flex items-center space-x-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#F47721] text-white tracking-wider uppercase">
                <Sparkles className="w-3 h-3 mr-1" /> ADMISSIONS OPEN
              </span>
              <span className="text-xs text-slate-400 flex items-center">
                <Building2 className="w-3.5 h-3.5 mr-1 text-[#F47721]" /> Bhalki – 585328
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F47721]">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">All Courses</a></li>
              <li><a href="#dtp" className="hover:text-white transition-colors">DTP Services</a></li>
              <li><a href="#facilities" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Computer Lab Gallery</a></li>
              <li><a href="#enquiry" className="hover:text-white transition-colors">Admission Enquiry</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Col 3: Popular Courses */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F47721]">
              Training Courses
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {COURSES_DATA.slice(0, 8).map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCourse(course.name);
                      const el = document.getElementById('enquiry');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-[#F47721] transition-colors text-left"
                  >
                    • {course.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#F47721]">
              Reach Out
            </h4>
            
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5" />
                <span>Government Hospital Opposite, Bhalki, Karnataka – 585328, India.</span>
              </div>

              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#F47721] shrink-0" />
                <div>
                  <a href="tel:9845556207" className="hover:text-white font-bold block">
                    +91 9845556207
                  </a>
                  <span className="text-[10px] text-slate-400 block">
                    Helpline: 8123965258 / 7676702995
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a 
                  href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-emerald-300 font-semibold"
                >
                  WhatsApp: 9845556207
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-[#F47721] hover:bg-[#D95F0B] shadow-sm transition-all"
              >
                Enquire for Admission
              </a>
            </div>
          </div>

        </div>

        {/* Local SEO Tags Section */}
        <div className="py-8 border-b border-white/10">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Local Computer Training & Education Hub – Bhalki (Karnataka):
          </div>
          <div className="flex flex-wrap gap-2">
            {seoKeywords.map((keyword, index) => (
              <span
                key={index}
                className="text-[11px] text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5 hover:border-slate-500 transition-colors"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © Inspire Computer Training Centre. All rights reserved.
          </div>

          <div className="flex items-center space-x-1 text-slate-400">
            <span>Operated with care by</span>
            <strong className="text-slate-200">Vaishnavi Educational Charitable Trust</strong>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
