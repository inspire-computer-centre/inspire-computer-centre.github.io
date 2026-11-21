import React from 'react';
import { CheckCircle2, BookOpen, Target, HeartHandshake, MapPin } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#F47721] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            <span>About Our Institute</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071B49] tracking-tight">
            Committed to Quality Computer Education in Bhalki
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Empowering students, working professionals, and job aspirants with practical digital skills and computer literacy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-card border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                  alt="Students learning practical computer skills in classroom at Inspire Computer Training Centre Bhalki"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-xs font-semibold text-orange-300 uppercase tracking-wider">
                    Vaishnavi Educational Charitable Trust
                  </span>
                  <p className="text-base font-bold">
                    Inspire Computer Training Centre
                  </p>
                  <p className="text-xs text-slate-200 flex items-center">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-[#F47721]" />
                    Opposite Government Hospital, Bhalki
                  </p>
                </div>
              </div>

              {/* Trust Badge Card */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-[#071B49] text-white p-4 rounded-xl shadow-xl border border-white/20 max-w-xs">
                <div className="flex items-start space-x-3">
                  <HeartHandshake className="w-6 h-6 text-[#F47721] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold">Social & Skill Vision</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Operated with dedication to make standard computer training accessible to all students of Bhalki and nearby taluks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#071B49]">
                Inspire Computer Training Centre
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                <strong className="text-slate-900">Inspire Computer Training Centre</strong>, situated conveniently opposite the Government Hospital in Bhalki, Karnataka, is an educational initiative managed under the aegis of <strong className="text-slate-900">Vaishnavi Educational Charitable Trust</strong>.
              </p>

              <p className="text-slate-600 leading-relaxed">
                Our core focus is delivering practical, hands-on computer education that bridges the gap between academic theory and real-world administrative and business demands. We believe that true digital literacy comes from active practice on desktop systems, which is why every student receives direct computer time guided by experienced faculty.
              </p>

              <p className="text-slate-600 leading-relaxed">
                From basic computer literacy and multi-language typing (English, Kannada Nudi, Hindi) to advanced office automation, Tally Prime accounting with GST, and comprehensive Desktop Publishing (DTP) services, we provide training designed to enhance career prospects and administrative competence.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 rounded-lg bg-orange-100 text-[#F47721]">
                    <Target className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900">Practical Orientation</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Focus on real typing speed benchmarks, voucher generation, document layout, and error-free execution.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 rounded-lg bg-blue-100 text-[#071B49]">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900">Structured Learning</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Carefully mapped lessons designed for school & college students, competitive exam aspirants, and job seekers.
                </p>
              </div>
            </div>

            {/* Key Commitments Bullet points */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700">
                  Step-by-step guidance by dedicated instructors with individual doubt resolution.
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700">
                  Government Hospital Opposite location makes the centre easily reachable by bus and local transport.
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-700">
                  Institute Certificate issued under Vaishnavi Educational Charitable Trust.
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
