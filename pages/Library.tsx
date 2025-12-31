import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown, BookOpen, Eye, ArrowRight, ChevronLeft, ChevronRight, RefreshCw, PlusCircle, Edit } from 'lucide-react';
import { POEMS } from '../data';

const Library: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('全部分类');

  // Filter Logic
  const filteredPoems = POEMS.filter(poem => {
    const matchesSearch = poem.title.includes(searchTerm) || poem.author.includes(searchTerm);
    const matchesCategory = filterCategory === '全部分类' || poem.category.includes(filterCategory) || poem.tags.some(t => t.includes(filterCategory));
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 flex flex-col items-center w-full relative">
      {/* Header Banner */}
      <div className="w-full bg-white border-b border-[#f2f3f3] py-10 px-4 lg:px-40 flex justify-center bg-paper-texture">
        <div className="max-w-[1200px] w-full flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-ink text-4xl font-bold tracking-tight font-serif">诗集库</h1>
            <p className="text-ink-light text-base font-light tracking-wide">收录社员原创诗词集，传承古典文化，共赏风雅。</p>
          </div>
          <button className="flex items-center gap-2 h-9 px-4 rounded-lg bg-[#f2f3f3] hover:bg-[#e5e7eb] transition-colors text-ink text-sm font-medium border border-transparent hover:border-gray-300">
            <PlusCircle size={18} />
            <span>申请收录</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-[61px] z-40 w-full bg-white/95 backdrop-blur shadow-sm border-b border-[#f2f3f3] px-4 lg:px-40 py-4 flex justify-center transition-all duration-300">
        <div className="max-w-[1200px] w-full flex flex-col lg:flex-row gap-4 justify-between items-center">
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {/* Search */}
            <div className="relative group w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-ink-light">
                <Search size={20} />
              </div>
              <input 
                className="block w-full p-2.5 pl-10 pr-8 text-sm text-ink bg-[#f2f3f3] border-none rounded-lg focus:ring-1 focus:ring-primary focus:bg-white transition-all placeholder-ink-light/70 outline-none" 
                placeholder="筛选作者..." 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Category Dropdown (Simulated) */}
            <div className="relative">
              <select 
                className="appearance-none bg-[#f2f3f3] hover:bg-[#e5e7eb] text-ink text-sm rounded-lg focus:ring-1 focus:ring-primary block w-32 p-2.5 pr-8 border-none cursor-pointer transition-colors outline-none"
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="全部分类">全部分类</option>
                <option value="山水">山水田园</option>
                <option value="怀古">怀古咏史</option>
                <option value="离别">送别感遇</option>
                <option value="七言">七言律诗</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-ink">
                <ChevronDown size={18} />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
            <div className="flex items-center gap-2">
              <span className="text-sm text-ink-light whitespace-nowrap">排序：</span>
              <div className="flex bg-[#f2f3f3] rounded-lg p-1 gap-1">
                <button className="px-3 py-1.5 rounded bg-white shadow-sm text-xs font-medium text-ink transition-all">最新更新</button>
                <button className="px-3 py-1.5 rounded hover:bg-white/50 text-xs font-medium text-ink-light hover:text-ink transition-all">最多浏览</button>
              </div>
            </div>
            <button 
              className="flex items-center gap-1 text-sm text-ink-light hover:text-primary transition-colors ml-2 px-2 py-1"
              onClick={() => { setSearchTerm(''); setFilterCategory('全部分类'); }}
            >
              <RefreshCw size={14} />
              <span className="hidden sm:inline">重置筛选</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="w-full px-4 lg:px-40 py-10 bg-background-light min-h-[500px]">
        <div className="max-w-[1200px] w-full mx-auto">
          {filteredPoems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredPoems.map((poem) => (
                <div key={poem.id} className="group flex flex-col bg-white rounded-lg overflow-hidden border border-[#eaeaea] hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)]">
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                      style={{ backgroundImage: `url("${poem.coverImage}")` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                    <div className="absolute bottom-3 left-4 text-white">
                      <span className="text-xs font-light bg-primary/90 px-2 py-0.5 rounded backdrop-blur-sm">{poem.category}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1 p-5 relative">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-ink mb-1 group-hover:text-primary transition-colors font-serif tracking-tight">{poem.title}</h3>
                      <div className="flex items-center gap-2 text-ink-light text-sm">
                        <Edit size={14} />
                        <span>{poem.author}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {poem.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-background-light text-ink-light text-xs rounded border border-gray-100">#{tag}</span>
                      ))}
                    </div>
                    
                    <div className="mt-auto flex items-center justify-between border-t border-dashed border-gray-200 pt-4">
                      <div className="flex gap-4 text-xs text-ink-light/80 font-sans">
                        <div className="flex items-center gap-1" title="诗词数量">
                          <BookOpen size={14} />
                          <span>1首</span>
                        </div>
                        <div className="flex items-center gap-1" title="浏览量">
                          <Eye size={14} />
                          <span>{poem.views.toLocaleString()}</span>
                        </div>
                      </div>
                      <Link to={`/poem/${poem.id}`} className="text-primary hover:text-primary-dark font-medium text-sm flex items-center gap-0.5 group/btn">
                          查看诗集
                          <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="size-20 bg-[#f2f3f3] rounded-full flex items-center justify-center mb-4 text-ink-light">
                   <BookOpen size={40} />
                </div>
                <h3 className="text-lg font-bold text-ink mb-2">暂无相关诗集</h3>
                <p className="text-ink-light text-sm">请尝试调整筛选条件或搜索其他关键词</p>
                <button 
                  className="mt-4 text-primary font-medium hover:underline text-sm"
                  onClick={() => { setSearchTerm(''); setFilterCategory('全部分类'); }}
                >
                  清除所有筛选
                </button>
             </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center items-center py-8 border-t border-[#eaeaea] mt-auto">
            <div className="flex items-center gap-6 font-serif text-base">
              <button className="flex items-center gap-1 text-ink-light hover:text-primary disabled:opacity-50 transition-colors group">
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                <span className="hidden sm:inline">上一页</span>
              </button>
              <div className="flex items-center gap-4 text-ink-light">
                <button className="text-ink font-bold border-b-2 border-primary pb-[2px]">1</button>
                <button className="hover:text-primary relative hover:after:w-full after:w-0 after:h-[1px] after:bg-primary after:absolute after:bottom-0 after:left-0 after:transition-all">2</button>
                <button className="hover:text-primary relative hover:after:w-full after:w-0 after:h-[1px] after:bg-primary after:absolute after:bottom-0 after:left-0 after:transition-all">3</button>
                <span className="pb-1 text-ink-light/50">...</span>
                <button className="hover:text-primary relative hover:after:w-full after:w-0 after:h-[1px] after:bg-primary after:absolute after:bottom-0 after:left-0 after:transition-all">12</button>
              </div>
              <button className="flex items-center gap-1 text-ink-light hover:text-primary disabled:opacity-50 transition-colors group">
                <span className="hidden sm:inline">下一页</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Library;