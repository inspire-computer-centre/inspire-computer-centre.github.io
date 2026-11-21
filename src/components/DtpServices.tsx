import React from 'react';
import { DTP_SERVICES_DATA, DtpService } from '../data/dtpData';
import { 
  GraduationCap, 
  BookOpen, 
  FileCheck, 
  Layout, 
  Layers, 
  Printer, 
  Maximize2, 
  Palette, 
  Briefcase, 
  Image, 
  MessageCircle,
  FileSpreadsheet
} from 'lucide-react';

interface DtpServicesProps {
  onEnquireDtp: (serviceTitle: string) => void;
}

export const DtpServices: React.FC<DtpServicesProps> = ({ onEnquireDtp }) => {
  const renderDtpIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-[#F47721]" };
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap {...props} />;
      case 'BookOpen': return <BookOpen {...props} />;
      case 'FileCheck': return <FileCheck {...props} />;
      case 'Layout': return <Layout {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'Printer': return <Printer {...props} />;
      case 'Maximize2': return <Maximize2 {...props} />;
      case 'Palette': return <Palette {...props} />;
      case 'Briefcase': return <Briefcase {...props} />;
      case 'Image': return <Image {...props} />;
      default: return <FileSpreadsheet {...props} />;
    }
  };

  return (
    <section id="dtp" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#F47721] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            <span>Specialized Desktop Publishing</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] tracking-tight">
            Complete DTP & Printing Works
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Professional document typesetting, page layout, and prepress design solutions for students, schools, colleges, authors, and corporate offices in Bhalki.
          </p>
        </div>

        {/* 10 DTP Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {DTP_SERVICES_DATA.map((service: DtpService) => (
            <div
              key={service.id}
              className="bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200/80 hover:border-[#F47721] shadow-xs hover:shadow-card transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 group-hover:border-orange-300 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {renderDtpIcon(service.iconName)}
                </div>

                <h3 className="text-base font-bold text-[#071B49] group-hover:text-[#F47721] transition-colors mb-2">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200/60">
                <button
                  type="button"
                  onClick={() => onEnquireDtp(service.title)}
                  className="w-full text-xs font-bold text-[#071B49] group-hover:text-[#F47721] flex items-center justify-between"
                >
                  <span>Request Work</span>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DTP Guarantee Box */}
        <div className="mt-12 bg-orange-50 border border-orange-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold text-[#071B49]">
              Need Urgent College Project or Question Paper Typing?
            </h4>
            <p className="text-sm text-slate-600">
              Bring your handwritten notes, syllabus copy, or digital drafts to Inspire Computer Training Centre.
            </p>
          </div>

          <a
            href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre,%20I%20need%20assistance%20with%20DTP%20/%20Project%20Work"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold text-white bg-[#071B49] hover:bg-[#0C235E] shadow-sm transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4 mr-2 text-[#F47721]" />
            Send Requirements on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};
