import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Download, ZoomIn, ZoomOut, MessageSquare, ExternalLink } from 'lucide-react';
import { POEMS } from '../data';
import { Poem } from '../types';

const PoemDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [poem, setPoem] = useState<Poem | null>(null);
  const [fontSize, setFontSize] = useState(100);
  const [showAnnotations, setShowAnnotations] = useState(true);

  useEffect(() => {
    // Simulate fetch
    const found = POEMS.find(p => p.id === id);
    if (found) setPoem(found);
  }, [id]);

  if (!poem) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex-1 flex justify-center py-8 px-4 md:px-10 lg:px-40">
      <div className="w-full max-w-[960px] flex flex-col gap-10">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-primary">首页</Link>
          <ChevronRight size={12} />
          <Link to="/library" className="hover:text-primary">诗集库</Link>
          <ChevronRight size={12} />
          <span className="text-ink font-medium">{poem.title}</span>
        </div>

        {/* Info Card */}
        <section className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8">
          <div className="shrink-0 w-full md:w-64">
            <div 
              className="aspect-[3/4] w-full rounded-lg bg-cover bg-center shadow-md relative overflow-hidden group"
              style={{ backgroundImage: `url("${poem.coverImage}")` }}
            >
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="absolute bottom-4 left-4 text-white drop-shadow-md">
                <span className="block text-2xl font-calligraphy mb-1">{poem.title}</span>
                <span className="text-xs opacity-90 font-kaiti">{poem.author} 著</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col flex-1 gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-bold">已完结</span>
                <span className="text-gray-400 text-sm">更新于 {poem.date}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-calligraphy text-ink mb-2">{poem.title}</h1>
              <p className="text-lg font-kaiti text-gray-600">作者：{poem.author}</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {poem.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full bg-background-light hover:bg-primary/20 hover:text-primary transition-colors text-xs font-medium text-gray-600 cursor-pointer">
                  # {tag}
                </span>
              ))}
            </div>

            <div className="bg-background-light border-l-4 border-primary/40 p-4 rounded-r-lg">
              <p className="text-gray-700 font-kaiti leading-relaxed">
                 {poem.description}
              </p>
            </div>

            <div className="mt-auto flex gap-4">
              <button className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-bold hover:bg-primary-dark transition-all shadow-sm active:scale-95">
                <span>开始阅读</span>
              </button>
              <Link to="/library" className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-gray-100 text-ink font-medium hover:bg-gray-200 transition-all">
                <ArrowLeft size={16} />
                <span>返回诗集库</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Toolbar */}
        <div className="sticky top-20 z-40 bg-white/95 backdrop-blur shadow-sm border border-gray-100 rounded-lg p-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500">字体大小</span>
            <div className="flex items-center gap-2">
              <ZoomOut size={16} className="text-gray-400 cursor-pointer" onClick={() => setFontSize(Math.max(80, fontSize - 10))} />
              <input 
                type="range" 
                min="80" 
                max="150" 
                value={fontSize} 
                onChange={(e) => setFontSize(parseInt(e.target.value))}
                className="h-1 w-24 md:w-32 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <ZoomIn size={16} className="text-gray-400 cursor-pointer" onClick={() => setFontSize(Math.min(150, fontSize + 10))} />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={showAnnotations} 
                onChange={(e) => setShowAnnotations(e.target.checked)}
                className="rounded text-primary border-gray-300 focus:ring-primary/50" 
              />
              <span className="text-sm font-medium text-gray-600 group-hover:text-primary transition-colors">显示注解</span>
            </label>
            <div className="h-4 w-px bg-gray-200"></div>
            <button className="text-gray-500 hover:text-primary flex items-center gap-1 text-sm font-medium">
              <Download size={18} />
              <span className="hidden sm:inline">下载全本</span>
            </button>
          </div>
        </div>

        {/* Poem Content Area */}
        <div className="flex flex-col gap-16 pb-12">
           <article className="bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-50 relative overflow-hidden transition-all duration-300">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
             
             <header className="mb-8 text-center">
               <h2 className="text-3xl font-bold text-ink mb-3 tracking-wide font-serif">{poem.title}</h2>
               <p className="font-kaiti text-gray-500 text-lg">{poem.author}</p>
             </header>

             <div 
               className="text-center max-w-2xl mx-auto" 
               style={{ fontSize: `${fontSize}%` }}
             >
               <p className="leading-[2] text-ink font-serif whitespace-pre-line">
                 {poem.content.join('\n')}
               </p>
             </div>

             {showAnnotations && poem.annotations && (
               <div className="mt-12 max-w-2xl mx-auto animate-in fade-in duration-500">
                 <details className="group bg-background-light rounded-lg border border-transparent open:border-gray-200 transition-all duration-300" open>
                    <summary className="flex items-center gap-2 p-3 text-sm font-bold text-primary cursor-pointer hover:bg-primary/5 rounded-lg select-none list-none">
                      <ChevronRight size={18} className="transition-transform group-open:rotate-90" />
                      <span>查看注解</span>
                    </summary>
                    <div className="px-4 pb-4 pt-1">
                      <ul className="space-y-2 text-sm text-gray-600 font-kaiti">
                        {Object.entries(poem.annotations).map(([key, val]) => (
                          <li key={key}>
                            <span className="font-bold text-ink">[{key}]</span> {val}
                          </li>
                        ))}
                      </ul>
                    </div>
                 </details>
               </div>
             )}
           </article>
        </div>

        {/* Interaction Section */}
        <section className="border-t border-gray-200 pt-10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-ink flex items-center gap-2">
              <MessageSquare className="text-primary" size={20} />
              诗友交流
            </h3>
            <a 
              href="https://github.com/juyue-poetry/discussions" 
              target="_blank" 
              rel="noreferrer"
              className="text-sm font-medium text-gray-500 hover:text-primary flex items-center gap-1"
            >
              <ExternalLink size={14} />
              前往 GitHub 参与讨论
            </a>
          </div>

          <div className="grid gap-4">
            {/* Mock Comments */}
            <div className="bg-white p-4 rounded-lg border border-gray-100 flex gap-4">
              <div className="shrink-0 size-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold font-kaiti">张</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm text-ink">张三</span>
                  <span className="text-xs text-gray-400">2天前</span>
                </div>
                <p className="text-sm text-gray-600 font-kaiti">读来令人心胸开阔，又不免生出几分悲凉。</p>
              </div>
            </div>
             <div className="bg-white p-4 rounded-lg border border-gray-100 flex gap-4">
              <div className="shrink-0 size-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold font-kaiti">王</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-sm text-ink">王五</span>
                  <span className="text-xs text-gray-400">5天前</span>
                  <span className="bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded">编委</span>
                </div>
                <p className="text-sm text-gray-600 font-kaiti">意境悠远，耐人寻味。期待更多佳作。</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PoemDetail;