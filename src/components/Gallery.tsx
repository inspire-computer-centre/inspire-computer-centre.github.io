import React, { useState } from 'react';
import { GALLERY_DATA, GalleryItem } from '../data/galleryData';
import { Eye, X, Image as ImageIcon, Sparkles } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Computer Lab', 'Desktop Workstations', 'Training Environment', 'Classroom'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === selectedCategory);

  const resolveUrl = (path: string) => {
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    const cleanPath = path.startsWith('/') ? path.slice(1) : path;
    return `${import.meta.env.BASE_URL}${cleanPath}`;
  };

  return (
    <section id="gallery" className="py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-[#F47721] bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            <ImageIcon className="w-3.5 h-3.5 mr-1" />
            <span>Infrastructure & Campus</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#071B49] tracking-tight">
            Computer Lab & Training Gallery
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Take a look inside our computer laboratory, typing workstations, and interactive training environment at Bhalki.
          </p>

          <p className="text-xs text-slate-500 font-medium">
            *Actual institute campus and computer laboratory at Inspire Computer Training Centre, opposite Government Hospital, Bhalki.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#071B49] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item: GalleryItem) => (
            <div
              key={item.id}
              onClick={() => setActiveModalItem(item)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 aspect-[4/3] cursor-pointer shadow-soft hover:shadow-card-hover border border-slate-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              <img
                src={resolveUrl(item.imageUrl)}
                alt={item.altText}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B49]/90 via-transparent to-black/20 opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Card Bottom Meta */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#F47721] mb-1.5">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-white leading-snug drop-shadow-sm">
                  {item.title}
                </h3>
              </div>

              {/* Hover Eye Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeModalItem && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn"
            onClick={() => setActiveModalItem(null)}
          >
            <div 
              className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-[#F47721] transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="max-h-[75vh] overflow-hidden flex items-center justify-center bg-black">
                <img
                  src={resolveUrl(activeModalItem.imageUrl)}
                  alt={activeModalItem.altText}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="p-6 bg-[#071B49] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs uppercase font-bold text-[#F47721] tracking-wider">
                    {activeModalItem.category}
                  </span>
                  <h3 className="text-xl font-bold mt-0.5">
                    {activeModalItem.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Inspire Computer Training Centre • Bhalki, Karnataka
                  </p>
                </div>

                <a
                  href="#enquiry"
                  onClick={() => setActiveModalItem(null)}
                  className="inline-flex items-center px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-[#F47721] hover:bg-[#D95F0B] shadow-md transition-all shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1.5" /> Enquire for Admission
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
