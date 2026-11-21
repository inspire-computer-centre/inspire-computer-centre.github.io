import React from 'react';
import { Sparkles, ArrowRight, PhoneCall, Award, Monitor, ShieldCheck, MapPin } from 'lucide-react';

interface HeroProps {
  onExploreCourses: () => void;
  onEnquire: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreCourses, onEnquire }) => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-100">
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 translate-y-1/3 w-96 h-96 bg-orange-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Institute Info & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Trust & Admissions Open Badge */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-[#071B49] text-white shadow-sm tracking-wide uppercase">
                <Sparkles className="w-4 h-4 mr-1.5 text-[#F47721] animate-pulse" />
                ADMISSIONS OPEN
              </span>
              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-orange-50 text-[#F47721] border border-orange-200">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-[#F47721]" />
                Vaishnavi Educational Charitable Trust
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#071B49] tracking-tight leading-[1.15]">
                Learn Today, <br />
                <span className="text-[#F47721]">Lead Tomorrow.</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-700">
                Inspire Computer Training Centre – <span className="font-semibold text-[#071B49]">Bhalki, Karnataka</span>
              </p>
            </div>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Empowering students, job seekers, and professionals with certified practical computer education. 
              Master <span className="font-semibold text-slate-800">Tally Prime with GST</span>, <span className="font-semibold text-slate-800">MS Office 2019</span>, 
              <span className="font-semibold text-slate-800"> English, Kannada Nudi & Hindi Typing</span>, and professional <span className="font-semibold text-slate-800">DTP Works</span> on dedicated desktop systems.
            </p>

            {/* Location & Contact Notice Bar */}
            <div className="inline-flex items-center text-xs sm:text-sm text-slate-500 bg-white py-2 px-3 rounded-lg border border-slate-200 shadow-xs">
              <MapPin className="w-4 h-4 text-[#F47721] mr-1.5 shrink-0" />
              <span>Government Hospital Opposite, Bhalki – 585328, Karnataka</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreCourses}
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-bold text-white bg-[#071B49] hover:bg-[#0C235E] shadow-soft hover:shadow-card transition-all duration-200 group"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onEnquire}
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl text-base font-bold text-white bg-[#F47721] hover:bg-[#D95F0B] shadow-orange-glow transition-all duration-200"
              >
                <span>Admission Enquiry</span>
              </button>

              <a
                href="tel:9845556207"
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 rounded-xl text-base font-bold text-slate-700 bg-white border border-slate-300 hover:border-[#071B49] hover:text-[#071B49] shadow-xs transition-all"
              >
                <PhoneCall className="w-4 h-4 mr-2 text-[#F47721]" />
                <span>Call 9845556207</span>
              </a>
            </div>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-200 text-left">
              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-blue-50 text-[#071B49]">
                  <Monitor className="w-5 h-5 text-[#071B49]" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Facilities</div>
                  <div className="text-sm font-bold text-slate-800">Modern Lab</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-orange-50 text-[#F47721]">
                  <Award className="w-5 h-5 text-[#F47721]" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Recognition</div>
                  <div className="text-sm font-bold text-slate-800">Certificates</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-blue-50 text-[#071B49]">
                  <ShieldCheck className="w-5 h-5 text-[#071B49]" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Training</div>
                  <div className="text-sm font-bold text-slate-800">100% Practical</div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="p-2 rounded-lg bg-orange-50 text-[#F47721]">
                  <Sparkles className="w-5 h-5 text-[#F47721]" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Methodology</div>
                  <div className="text-sm font-bold text-slate-800">Job-Oriented</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative card border */}
              <div className="relative rounded-2xl p-2 bg-gradient-to-tr from-[#071B49] via-slate-800 to-[#F47721] shadow-card">
                
                {/* Main Image Container */}
                <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                    alt="Computer training laboratory and practical workstation at Inspire Computer Training Centre Bhalki"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/80 via-transparent to-black/20" />
                  
                  {/* Floating Overlay Badge on Image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="inline-block px-2.5 py-1 rounded bg-[#F47721] text-xs font-bold uppercase tracking-wider mb-1">
                      Practical Computer Lab
                    </div>
                    <p className="text-sm font-medium text-slate-100">
                      Equipped with dedicated desktop workstations & high-speed typing software
                    </p>
                  </div>
                </div>

              </div>

              {/* Floating Stat Card 1: Typing & Tally Specialization */}
              <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 bg-white p-3.5 rounded-xl shadow-card border border-slate-100 max-w-xs animate-bounce-slow">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center text-[#F47721] shrink-0 font-bold">
                  ⌨️
                </div>
                <div className="text-xs">
                  <div className="font-bold text-[#071B49]">Typing Mastery</div>
                  <div className="text-slate-500">English • Kannada Nudi • Hindi</div>
                </div>
              </div>

              {/* Floating Stat Card 2: Trust Stamp */}
              <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-2 bg-[#071B49] text-white py-2.5 px-4 rounded-xl shadow-lg border border-white/20">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-bold">Certified Courses</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
