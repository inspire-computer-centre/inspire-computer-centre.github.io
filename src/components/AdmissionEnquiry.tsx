import React, { useState, useEffect } from 'react';
import { COURSES_DATA } from '../data/coursesData';
import { Sparkles, MessageCircle, AlertCircle, CheckCircle2, User, BookOpen } from 'lucide-react';

interface AdmissionEnquiryProps {
  initialCourse?: string;
}

export const AdmissionEnquiry: React.FC<AdmissionEnquiryProps> = ({ initialCourse }) => {
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(initialCourse || '');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submittedSuccessfully, setSubmittedSuccessfully] = useState(false);

  useEffect(() => {
    if (initialCourse) {
      setSelectedCourse(initialCourse);
    }
  }, [initialCourse]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!studentName.trim()) {
      newErrors.studentName = 'Please enter student name';
    } else if (studentName.trim().length < 2) {
      newErrors.studentName = 'Name must be at least 2 characters';
    }

    // Indian 10-digit mobile number validation
    const cleanMobile = mobileNumber.replace(/\D/g, '');
    if (!cleanMobile) {
      newErrors.mobileNumber = 'Please enter mobile number';
    } else if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number starting with 6-9';
    }

    if (!selectedCourse) {
      newErrors.selectedCourse = 'Please select a course of interest';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const cleanMobile = mobileNumber.replace(/\D/g, '');
    
    // Construct pre-filled WhatsApp message
    const formattedText = 
`*New Admission Enquiry - Inspire Computer Training Centre*
---------------------------------------
👤 *Student Name:* ${studentName.trim()}
📱 *Contact Number:* +91 ${cleanMobile}
📚 *Interested Course:* ${selectedCourse}
💬 *Message/Query:* ${message.trim() ? message.trim() : 'I would like to know batch timings, syllabus, and admission details.'}
---------------------------------------
📍 *Centre:* Opposite Govt Hospital, Bhalki (Karnataka - 585328)`;

    const whatsappUrl = `https://wa.me/919845556207?text=${encodeURIComponent(formattedText)}`;

    // Set success indicator
    setSubmittedSuccessfully(true);

    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="enquiry" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-[#071B49] via-[#0B2562] to-[#071B49] rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-card relative overflow-hidden">
          
          {/* Ambient background rings */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#F47721]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Column: Context & Instructions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#F47721] bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                <span>Quick WhatsApp Admission Desk</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Get Course Details & Confirm Your Seat
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Fill in your details below. Your enquiry will instantly open in WhatsApp addressed directly to the official admission counsellor at <strong className="text-white">Inspire Computer Training Centre</strong>, Bhalki.
              </p>

              <div className="space-y-3 pt-2 text-sm text-slate-300">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>Instant response on official WhatsApp: <strong className="text-white">9845556207</strong></span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>Morning, afternoon & evening batch options available</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    ✓
                  </div>
                  <span>Practical hands-on training with individual desktop access</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300">
                <span className="text-[#F47721] font-bold">Privacy Note:</span> No login or database account required. Your enquiry connects directly to our registered WhatsApp desk.
              </div>
            </div>

            {/* Right Column: Admission Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-6 sm:p-8 text-slate-800 shadow-2xl">
                
                <h3 className="text-xl sm:text-2xl font-bold text-[#071B49] mb-1">
                  Student Admission Form
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mb-6">
                  Select your desired course and reach out to our Bhalki training desk.
                </p>

                {submittedSuccessfully && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">Opening WhatsApp...</div>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        If WhatsApp didn't open automatically, please click below or message directly to <strong>9845556207</strong>.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Student Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Student Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={studentName}
                        onChange={(e) => {
                          setStudentName(e.target.value);
                          if (errors.studentName) setErrors({ ...errors, studentName: '' });
                        }}
                        placeholder="e.g. Ramesh Patil"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.studentName
                            ? 'border-red-400 focus:ring-red-300'
                            : 'border-slate-300 focus:border-[#071B49] focus:ring-[#071B49]/20'
                        }`}
                      />
                    </div>
                    {errors.studentName && (
                      <p className="mt-1 text-xs text-red-500 flex items-center">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.studentName}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Mobile Number (WhatsApp) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 font-semibold text-sm">
                        +91
                      </div>
                      <input
                        type="tel"
                        maxLength={10}
                        value={mobileNumber}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setMobileNumber(val);
                          if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: '' });
                        }}
                        placeholder="98455XXXXX"
                        className={`w-full pl-12 pr-4 py-3 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.mobileNumber
                            ? 'border-red-400 focus:ring-red-300'
                            : 'border-slate-300 focus:border-[#071B49] focus:ring-[#071B49]/20'
                        }`}
                      />
                    </div>
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-500 flex items-center">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  {/* Interested Course Dropdown */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Interested Course <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <select
                        value={selectedCourse}
                        onChange={(e) => {
                          setSelectedCourse(e.target.value);
                          if (errors.selectedCourse) setErrors({ ...errors, selectedCourse: '' });
                        }}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 ${
                          errors.selectedCourse
                            ? 'border-red-400 focus:ring-red-300'
                            : 'border-slate-300 focus:border-[#071B49] focus:ring-[#071B49]/20'
                        }`}
                      >
                        <option value="">-- Choose a Course --</option>
                        {COURSES_DATA.map((course) => (
                          <option key={course.id} value={course.name}>
                            {course.name} ({course.category})
                          </option>
                        ))}
                        <option value="DTP & Project Work">DTP & Project Work / Question Paper Typing</option>
                        <option value="Multiple Courses Package">Multiple Courses Package</option>
                      </select>
                    </div>
                    {errors.selectedCourse && (
                      <p className="mt-1 text-xs text-red-500 flex items-center">
                        <AlertCircle className="w-3.5 h-3.5 mr-1" />
                        {errors.selectedCourse}
                      </p>
                    )}
                  </div>

                  {/* Message (Optional) */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Any Specific Message or Batch Timing Preference (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. Interested in morning batch or weekend classes..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-[#071B49] focus:ring-[#071B49]/20 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-base font-bold text-white bg-[#F47721] hover:bg-[#D95F0B] shadow-orange-glow transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      <span>Send Admission Enquiry via WhatsApp</span>
                    </button>
                    <p className="text-center text-[11px] text-slate-400 mt-2">
                      Clicking will open WhatsApp to message <strong>+91 9845556207</strong> with your enquiry details.
                    </p>
                  </div>

                </form>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
