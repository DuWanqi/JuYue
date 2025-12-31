import React, { useState } from 'react';
import { Search, Edit3, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AUTHORS } from '../data';

const Authors: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLetter, setActiveLetter] = useState('全部');

  const ALPHABET = ['全部', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  const filteredAuthors = AUTHORS.filter(author => {
    const matchesSearch = author.name.includes(searchTerm);
    // Note: In a real app, we'd need a pinyin conversion library to filter by letter properly for Chinese names.
    // Here we just simulate filtering.
    const matchesLetter = activeLetter === '全部' || true; 
    return matchesSearch && matchesLetter;
  });

  return (
    <div className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-serif font-black mb-3 text-ink tracking-wide">作者名录</h2>
        <p className="text-gray-500 font-kaiti text-lg">汇聚社员佳作，传承诗词薪火</p>
      </div>

      {/* Controls Container */}
      <div className="bg-white rounded-xl shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] border border-gray-200 p-5 mb-10">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          
          {/* Alphabet Filter */}
          <div className="flex-1 w-full overflow-hidden">
            <div className="flex items-center gap-2 mb-2 lg:mb-0">
               <span className="text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0 mr-2">按姓氏排序</span>
            </div>
            <div className="flex gap-1 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
               {ALPHABET.map(char => (
                 <button 
                  key={char}
                  onClick={() => setActiveLetter(char)}
                  className={`shrink-0 size-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    activeLetter === char 
                      ? 'bg-primary text-white font-bold shadow-sm' 
                      : 'hover:bg-gray-100 text-gray-600'
                  }`}
                 >
                   {char}
                 </button>
               ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="w-full lg:w-72 shrink-0">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400 group-focus-within:text-primary transition-colors" />
              </div>
              <input 
                className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-lg leading-5 bg-background-light text-ink placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm transition duration-150 ease-in-out" 
                placeholder="搜索作者姓名..." 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredAuthors.map(author => (
          <div key={author.id} className="group relative bg-white rounded-xl border border-gray-100 p-6 hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center text-center">
            <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden border-2 border-primary/20 p-1 transition-transform duration-300 group-hover:scale-110">
              <div 
                className="w-full h-full rounded-full bg-cover bg-center" 
                style={{ backgroundImage: `url('${author.avatar}')` }}
              />
            </div>
            <h3 className="text-xl font-serif font-bold text-ink mb-2 group-hover:text-primary transition-colors">{author.name}</h3>
            <p className="text-sm text-gray-500 font-kaiti italic mb-4 line-clamp-3 leading-relaxed">
              {author.bio}
            </p>
            <div className="flex flex-wrap justify-center gap-2 mb-4 w-full">
               {author.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary-dark">
                    {tag}
                  </span>
               ))}
            </div>
            <div className="mt-auto pt-4 border-t border-dashed border-gray-200 w-full text-left">
              <p className="text-xs text-gray-400 mb-2 font-bold">代表作：</p>
              <div className="flex flex-col gap-1">
                {author.representativeWorks.map(work => (
                   <span key={work} className="text-sm font-serif text-ink hover:text-primary hover:underline decoration-primary/50 underline-offset-4 flex items-center justify-between group/link z-10 relative">
                     <span>{work}</span>
                     <ArrowUpRight size={14} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                   </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-10 flex justify-center pb-8">
        <div className="inline-flex items-center rounded-lg bg-white border border-gray-200 shadow-sm">
          <button className="px-3 py-2 border-r border-gray-200 hover:bg-gray-50 text-gray-500 rounded-l-lg transition-colors">
            <ChevronLeft size={16} />
          </button>
          <button className="px-4 py-2 text-sm font-medium bg-primary text-white border-r border-gray-200">1</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 border-r border-gray-200 transition-colors">2</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 border-r border-gray-200 transition-colors">3</button>
          <span className="px-4 py-2 text-sm text-gray-400 border-r border-gray-200">...</span>
          <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 border-r border-gray-200 transition-colors">12</button>
          <button className="px-3 py-2 hover:bg-gray-50 text-gray-500 rounded-r-lg transition-colors">
             <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authors;