import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Settings, Users, ArrowLeft } from 'lucide-react';
import { POEMS, NEWS, COLLECTIONS } from '../data';

const Home: React.FC = () => {
  const latestPoems = POEMS.slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90 mix-blend-multiply"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA8sb47ByD9nUjoWFd37NjQHmCV4ubruiR9gXhAYZEzBet42prkgBjtSLqJ-7ifgRqchWe_gEVvwvd1nTwon8PYRfVtlxZ_pK0Xsfm6QYK_RGZUukFBnLpfGr6YJMXyjneAIg2ORCZEP7Z2G1qt55RmmuLEWsRYXWqZw2VipBRCVz-PSqs8ifK08u6KkFegoAGxDUV97DNdAxd6rGpyepBmBT5kc6ICxMN68exApuqj8boLr445HM-0Qgt7ro2HNi9aNBIRuuoayVU")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background-light/40 via-background-light/70 to-background-light" />
        
        <div className="relative z-10 flex flex-col items-center gap-6 text-center px-4 max-w-4xl animate-in fade-in zoom-in duration-700">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-1 bg-primary/60 rounded-full mb-4" />
            <h1 className="text-ink text-7xl md:text-8xl font-calligraphy leading-tight tracking-wider drop-shadow-sm">
                掬月诗刊
            </h1>
            <h2 className="text-ink/80 text-lg md:text-xl font-kaiti mt-6 tracking-[0.2em]">
                掬水月在手，弄花香满衣
            </h2>
          </div>
          
          <div className="mt-10 flex gap-4">
            <Link to="/library" className="flex min-w-[120px] items-center justify-center rounded-sm border border-primary bg-primary/10 hover:bg-primary hover:text-white text-ink text-base font-medium tracking-wide shadow-sm transition-all duration-300 px-8 py-2 font-kaiti">
              浏览诗集
            </Link>
            <Link to="#" className="flex min-w-[120px] items-center justify-center rounded-sm border border-ink/20 hover:border-primary bg-white/60 hover:bg-white text-ink text-base font-medium tracking-wide shadow-sm transition-all backdrop-blur-sm px-8 py-2 font-kaiti">
              投稿指南
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Updates */}
      <section className="w-full px-4 md:px-10 py-12 flex justify-center">
        <div className="max-w-[1200px] w-full flex flex-col gap-8">
          <div className="flex items-end justify-between border-b border-primary/20 pb-4">
            <h2 className="text-ink text-3xl font-calligraphy leading-tight pl-2 border-l-4 border-primary">最新更新</h2>
            <Link to="/library" className="text-primary hover:text-primary-dark text-sm font-kaiti font-bold flex items-center gap-1 group">
               查看全部 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestPoems.map((poem) => (
              <Link to={`/poem/${poem.id}`} key={poem.id} className="group flex flex-col rounded-sm border border-primary/20 bg-white p-6 shadow-sm hover:shadow-lg hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 text-primary/5 text-9xl font-calligraphy select-none pointer-events-none group-hover:scale-110 transition-transform">
                  诗
                </div>
                <div className="flex items-start justify-between mb-4 z-10">
                  <span className="px-2 py-0.5 border border-primary/30 text-xs font-kaiti text-primary-dark">{poem.category}</span>
                  <span className="text-ink-light/60 text-xs font-kaiti">{poem.date}</span>
                </div>
                <div className="flex-1 flex flex-col gap-3 z-10">
                  <h3 className="text-ink text-xl font-bold font-serif group-hover:text-primary transition-colors">{poem.title}</h3>
                  <p className="text-ink-light text-sm font-kaiti leading-relaxed line-clamp-4 text-justify">
                    {poem.content[0]}<br/>{poem.content[1]}...
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-dashed border-gray-200 flex items-center gap-2 z-10">
                   <div className="size-6 rounded-full bg-gray-200 bg-cover" style={{ backgroundImage: `url(${poem.coverImage})` }} />
                   <span className="text-ink/80 text-sm font-medium">{poem.author}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Collections (Horizontal Scroll) */}
      <section className="w-full px-4 md:px-10 py-16 flex justify-center bg-primary/5 relative overflow-hidden">
         <div className="max-w-[1200px] w-full flex flex-col gap-8 z-10">
            <div className="flex items-end justify-between border-b border-ink/10 pb-4">
              <h2 className="text-ink text-3xl font-calligraphy leading-tight pl-2 border-l-4 border-primary">热门诗集</h2>
              <div className="flex gap-2">
                <button className="size-8 rounded-full border border-primary/30 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <ArrowLeft size={16} />
                </button>
                <button className="size-8 rounded-full border border-primary/30 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            
            <div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x">
              {COLLECTIONS.map((col) => (
                <div key={col.id} className="min-w-[280px] snap-center cursor-pointer group">
                  <div 
                    className="aspect-[3/4] rounded-sm bg-cover bg-center shadow-md group-hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                    style={{ backgroundImage: `url("${col.coverImage}")` }}
                  >
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 transition-opacity" />
                     <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                        <div className="w-8 h-px bg-white/70 mb-3" />
                        <h3 className="text-2xl font-calligraphy mb-1 tracking-wider">{col.title}</h3>
                        <p className="text-sm font-kaiti opacity-80">{col.subtitle}</p>
                     </div>
                  </div>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* News & Testimonials */}
      <section className="w-full px-4 md:px-10 py-16 flex justify-center">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* News Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-primary/20">
              <h2 className="text-ink text-2xl font-calligraphy pl-2 border-l-4 border-primary">诗社动态</h2>
            </div>
            <div className="flex flex-col gap-4">
              {NEWS.map((item) => (
                <Link to="#" key={item.id} className="group flex flex-col gap-1 p-5 rounded-sm bg-white shadow-sm border border-primary/10 hover:border-primary/40 transition-all hover:translate-x-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-ink text-lg font-bold group-hover:text-primary transition-colors font-serif">{item.title}</h3>
                    <span className="text-xs text-ink-light/60 font-kaiti border border-primary/20 px-1 rounded">{item.category}</span>
                  </div>
                  <p className="text-ink-light/80 text-sm line-clamp-2 mt-2 font-kaiti">{item.summary}</p>
                  <div className="mt-3 flex items-center gap-2 text-xs text-ink-light/60 font-kaiti">
                     {item.category === '公告' ? <Calendar size={14} /> : item.category === '维护' ? <Settings size={14} /> : <Users size={14} />}
                     {item.date}
                  </div>
                </Link>
              ))}
            </div>
            <button className="self-start mt-2 text-primary hover:text-primary/80 text-sm font-bold flex items-center gap-1 px-4 font-kaiti group">
               查看更多动态 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>

          {/* Testimonials Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
             <div className="flex items-center gap-2 mb-2 pb-2 border-b border-primary/20">
                <h2 className="text-ink text-2xl font-calligraphy pl-2 border-l-4 border-primary">诗友寄语</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-primary/20 rounded-sm p-6 relative shadow-sm hover:shadow-md transition-shadow">
                   <div className="text-primary/20 absolute top-4 left-4 font-serif text-6xl leading-[0] select-none">“</div>
                   <p className="text-ink font-kaiti text-lg italic leading-relaxed relative z-10 pt-6 px-2">
                      "诗歌是我们在这个喧嚣世界里最后的精神避难所。"
                   </p>
                   <div className="mt-6 flex justify-end border-t border-dashed border-gray-200 pt-3">
                      <div className="flex flex-col items-end">
                         <span className="text-sm font-bold text-ink font-serif">清风徐来</span>
                         <span className="text-xs text-ink-light/60 font-kaiti">于 杭州</span>
                      </div>
                   </div>
                </div>
                
                <div className="bg-primary/5 border border-primary/20 rounded-sm p-6 relative shadow-sm flex items-center justify-center min-h-[200px]">
                   <div className="font-calligraphy text-2xl text-ink vertical-text h-40 tracking-[0.3em] leading-loose">
                      且将新火试新茶<br/>诗酒趁年华
                   </div>
                   <div className="absolute bottom-4 right-4">
                      <div className="size-6 border border-red-800 rounded-sm flex items-center justify-center text-[10px] text-red-800 font-serif shadow-sm bg-white/50">苏轼</div>
                   </div>
                </div>

                <div className="bg-white border border-primary/20 rounded-sm p-6 relative shadow-sm md:col-span-2 hover:shadow-md transition-shadow">
                   <div className="text-primary/20 absolute top-4 left-4 font-serif text-6xl leading-[0] select-none">“</div>
                   <p className="text-ink font-kaiti text-lg italic leading-relaxed relative z-10 pt-6 px-2">
                      在这里遇到了很多志同道合的朋友，每一次更新都是一次心灵的洗礼。希望能一直坚持下去，让更多人感受到古韵之美。
                   </p>
                   <div className="mt-6 flex justify-end items-center gap-3 border-t border-dashed border-gray-200 pt-3">
                      <div className="size-8 rounded-full bg-gray-200 bg-cover shadow-inner" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBd7cJPx62s2YkOy7gr-uGshh7qamQbPyRZbPu4gjlX9uQvdF7-Mq0wqdQO2FfxUutVVSJZ9xud09XujLp6YIbLTbdyWHXQPw2q3--GWg0p4aD7rFZeO0XKYuu-qglbSyPSHUaQsFE9me2yowpoR5er6Lkyk8_pLLbK8rHHJYzx0r9x933q0mxSALWkMJuWM5-HJiSPVQ5h6oULGDkFCQ5k_-TEeerinMvLxNmwa2PawDevSgP3MEj1z3Mry4e1osAaUb7-8qDpfQQ")' }} />
                      <div className="flex flex-col">
                         <span className="text-sm font-bold text-ink font-serif">墨香</span>
                         <span className="text-xs text-ink-light/60 font-kaiti">2024年会员</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;