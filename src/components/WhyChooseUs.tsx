import React from 'react';
import { FACILITIES_DATA, Facility } from '../data/facilitiesData';
import { Users, Laptop, MonitorCheck, Award, Compass, ShieldCheck } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const renderFacilityIcon = (iconName: string) => {
    const props = { className: "w-7 h-7 text-white" };
    switch (iconName) {
      case 'Users': return <Users {...props} />;
      case 'Laptop': return <Laptop {...props} />;
      case 'MonitorCheck': return <MonitorCheck {...props} />;
      case 'Award': return <Award {...props} />;
      case 'Compass': return <Compass {...props} />;
      default: return <ShieldCheck {...props} />;
    }
  };

  return (
    <section id="facilities" className="py-16 lg:py-24 bg-[#071B49] text-white relative overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F47721]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#F47721] bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10">
            <span>Institute Strengths</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Why Choose Inspire Computer Training Centre?
          </h2>

          <p className="text-base sm:text-lg text-slate-300">
            Dedicated infrastructure, individual computer systems, and experienced faculty ensuring genuine skill development for every learner.
          </p>
        </div>

        {/* 5 Core Advertised Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FACILITIES_DATA.map((facility: Facility, index: number) => (
            <div
              key={facility.id}
              className={`rounded-2xl p-6 sm:p-8 bg-white/5 border border-white/10 hover:border-[#F47721]/60 hover:bg-white/10 transition-all duration-300 group flex flex-col justify-between ${
                index === 0 ? 'lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#F47721] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    {renderFacilityIcon(facility.iconName)}
                  </div>
                  <span className="text-4xl font-black text-white/10 group-hover:text-[#F47721]/30 transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#F47721] transition-colors mb-3">
                  {facility.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {facility.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 text-xs font-semibold text-slate-400 flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#F47721] mr-2" />
                <span>Verified Institute Facility</span>
              </div>
            </div>
          ))}

          {/* Quick Enrolment Feature Box to complete 6 grid spaces */}
          <div className="rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#F47721] to-[#D95F0B] text-white shadow-xl flex flex-col justify-between">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-1 rounded bg-black/20 text-xs font-bold uppercase tracking-wider">
                ADMISSIONS OPEN
              </span>
              <h3 className="text-xl font-extrabold text-white">
                Start Your Computer Training Today
              </h3>
              <p className="text-sm text-white/90 leading-relaxed">
                Comprehensive practical training available for students, working individuals, and competitive examination candidates.
              </p>
            </div>

            <div className="pt-6 mt-4">
              <a
                href="#enquiry"
                className="w-full inline-flex items-center justify-center px-5 py-3 rounded-xl bg-[#071B49] hover:bg-[#030E26] text-white text-sm font-bold shadow-md transition-all"
              >
                Book Your Seat Now
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
