import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { Courses } from './components/Courses';
import { DtpServices } from './components/DtpServices';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { AdmissionEnquiry } from './components/AdmissionEnquiry';
import { ContactUs } from './components/ContactUs';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export const App: React.FC = () => {
  const [selectedCourseForEnquiry, setSelectedCourseForEnquiry] = useState<string>('');

  const handleSelectCourse = (courseName: string) => {
    setSelectedCourseForEnquiry(courseName);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireClick = () => {
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreCourses = () => {
    const coursesEl = document.getElementById('courses');
    if (coursesEl) {
      coursesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireDtp = (serviceTitle: string) => {
    setSelectedCourseForEnquiry(`DTP Service: ${serviceTitle}`);
    const enquiryEl = document.getElementById('enquiry');
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 selection:bg-[#F47721] selection:text-white">
      {/* Sticky Header & Navigation */}
      <Navbar onOpenEnquiryModal={handleEnquireClick} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero 
          onExploreCourses={handleExploreCourses} 
          onEnquire={handleEnquireClick} 
        />

        {/* About Us Section */}
        <AboutUs />

        {/* Courses Section */}
        <Courses onSelectCourseForEnquiry={handleSelectCourse} />

        {/* DTP Work Section */}
        <DtpServices onEnquireDtp={handleEnquireDtp} />

        {/* Why Choose Us & Facilities */}
        <WhyChooseUs />

        {/* Computer Lab Gallery */}
        <Gallery />

        {/* Admission Enquiry Section */}
        <AdmissionEnquiry initialCourse={selectedCourseForEnquiry} />

        {/* Contact Us Section */}
        <ContactUs onOpenEnquiry={handleEnquireClick} />
      </main>

      {/* Footer */}
      <Footer onSelectCourse={handleSelectCourse} />

      {/* Floating Action Buttons */}
      <FloatingActions />
    </div>
  );
};

export default App;
