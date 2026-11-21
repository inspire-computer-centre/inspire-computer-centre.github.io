import React from 'react';
import { 
  MapPin, 
  Phone, 
  MessageCircle, 
  Clock, 
  Navigation, 
  Building2, 
  ShieldCheck,
  Sparkles
} from 'lucide-react';

interface ContactUsProps {
  onOpenEnquiry: () => void;
}

export const ContactUs: React.FC<ContactUsProps> = ({ onOpenEnquiry }) => {
  const encodedAddress = encodeURIComponent("Inspire Computer Training Centre, Opposite Government Hospital, Bhalki, Karnataka 585328");
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
  const embedMapUrl = `https://maps.google.com/maps?q=Government+Hospital+Bhalki+Karnataka+585328&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="py-16 lg:py-24 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#F47721] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            <span>Location & Support</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] tracking-tight">
            Contact Inspire Computer Training Centre
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Have questions about courses, typing practice, or DTP works? Visit our Bhalki centre or connect with us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Official Contact Details Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Institute Identity Card */}
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-slate-200 space-y-5">
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#071B49] text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6 text-[#F47721]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#071B49]">
                    Inspire Computer Training Centre
                  </h3>
                  <div className="flex items-center text-xs font-medium text-slate-500 mt-1">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1 text-[#F47721]" />
                    Run by Vaishnavi Educational Charitable Trust
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-4 text-sm">
                
                {/* Physical Address */}
                <div className="flex items-start space-x-3 text-slate-700">
                  <MapPin className="w-5 h-5 text-[#F47721] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Centre Address:</span>
                    <p className="text-slate-600 leading-relaxed mt-0.5">
                      Government Hospital Opposite, <br />
                      Bhalki – 585328, Karnataka, India.
                    </p>
                  </div>
                </div>

                {/* Phone Contact */}
                <div className="flex items-start space-x-3 text-slate-700">
                  <Phone className="w-5 h-5 text-[#F47721] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Phone & WhatsApp:</span>
                    <a 
                      href="tel:9845556207" 
                      className="text-[#071B49] font-bold text-base hover:text-[#F47721] transition-colors"
                    >
                      +91 9845556207
                    </a>
                  </div>
                </div>

                {/* Lab & Office Hours */}
                <div className="flex items-start space-x-3 text-slate-700">
                  <Clock className="w-5 h-5 text-[#F47721] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Training & Office Hours:</span>
                    <p className="text-slate-600 text-xs mt-0.5">
                      Monday to Saturday: 7:30 AM – 8:00 PM <br />
                      Sunday: Special Practice / Batch Sessions (Inquire for timings)
                    </p>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <a
                  href="tel:9845556207"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-bold text-white bg-[#071B49] hover:bg-[#0C235E] shadow-sm transition-all text-center"
                >
                  <Phone className="w-4 h-4 mr-2 text-[#F47721]" />
                  Click to Call
                </a>

                <a
                  href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre,%20I%20want%20to%20know%20more%20about%20admissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-all text-center"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Us
                </a>
              </div>

              {/* Directions Button */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl text-sm font-bold text-[#071B49] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all text-center"
              >
                <Navigation className="w-4 h-4 mr-2 text-[#F47721]" />
                Get Google Maps Directions
              </a>

            </div>

            {/* Admission CTA Box */}
            <div className="bg-gradient-to-r from-[#F47721] to-[#E0610D] text-white rounded-2xl p-6 shadow-md flex items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold">Ready to enroll?</h4>
                <p className="text-xs text-white/90 mt-0.5">Admissions Open for current batches.</p>
              </div>
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-bold text-[#071B49] bg-white hover:bg-slate-100 shadow-sm transition-all shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1 text-[#F47721]" />
                Enquire Now
              </button>
            </div>

          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-soft border border-slate-200 overflow-hidden">
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 mb-3">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#F47721]" />
                  <span className="text-xs font-bold text-slate-800">
                    Location: Opposite Govt Hospital, Bhalki
                  </span>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#071B49] hover:text-[#F47721] transition-colors"
                >
                  View Large Map ↗
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="w-full h-[400px] sm:h-[480px] rounded-xl overflow-hidden relative bg-slate-100">
                <iframe
                  title="Inspire Computer Training Centre Bhalki Location Map"
                  src={embedMapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              <div className="p-3 text-xs text-slate-500 flex items-center justify-between">
                <span>Centrally located in Bhalki city with easy access to bus stand and hospital junction.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
