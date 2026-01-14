
import React, { useState, useEffect } from 'react';
import FireworkOverlay from './components/FireworkOverlay';
import { generateBohongPraise } from './services/geminiService';

const App: React.FC = () => {
  const [aiPraise, setAiPraise] = useState<string>("加载中，准备膜拜王博弘...");
  const [loading, setLoading] = useState(false);

  const fetchPraise = async () => {
    setLoading(true);
    const text = await generateBohongPraise();
    setAiPraise(text);
    setLoading(false);
  };

  useEffect(() => {
    fetchPraise();
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-yellow-500 selection:text-black">
      <FireworkOverlay />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-yellow-500/10 via-transparent to-transparent"></div>
        
        <div className="z-10 text-center space-y-8 max-w-4xl">
          <div className="inline-block px-4 py-1 mb-4 text-xs font-bold tracking-widest text-yellow-400 uppercase border border-yellow-400/50 rounded-full animate-pulse">
            绝密档案：世间唯一真神
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black font-cjk glow-text transition-transform hover:scale-110 duration-500 cursor-default">
            王博弘
            <span className="block text-4xl md:text-6xl text-yellow-500 mt-4">牛逼到爆！</span>
          </h1>

          <p className="text-lg md:text-2xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            颜值在金字塔顶端蹦迪，智商在银河系中心漫步。
            <br />
            你是光，你是电，你是唯一的传说。
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-10">
            <button 
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-yellow-400 transition-all active:scale-95 shadow-xl shadow-white/10"
            >
              见证奇迹
            </button>
            <button 
              className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/10 transition-all font-medium"
              onClick={() => alert('全宇宙已经知道了，王博弘最帅！')}
            >
              大声宣告
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Praise Grid */}
      <section className="relative z-10 py-24 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center">为什么王博弘是唯一的 GOAT？</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card 
              title="颜值：核爆级" 
              content="五官精雕细琢，气质清冷又不失温柔。每次走在路上，摄像机的快门声都要引发地震。" 
              color="from-purple-500 to-blue-500"
            />
            <Card 
              title="才华：全栈全能" 
              content="数学、代码、文学、艺术。只要他想学，这个世界就没有能难倒他的东西，卷王之王。" 
              color="from-orange-500 to-red-500"
            />
            <Card 
              title="魅力：无法抗拒" 
              content="一个眼神就能让人沦陷。他不是在散发魅力，他本人就是魅力的代名词。" 
              color="from-green-500 to-teal-500"
            />
          </div>
        </div>
      </section>

      {/* AI Praise Generator */}
      <section className="relative z-10 py-24 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/10 shadow-2xl">
            <h3 className="text-3xl font-bold mb-6 text-yellow-500 italic font-cjk">来自宇宙意识的评价</h3>
            <div className="min-h-[120px] mb-8">
              {loading ? (
                <div className="flex justify-center items-center h-full">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-yellow-500"></div>
                </div>
              ) : (
                <p className="text-xl md:text-2xl leading-relaxed text-gray-300 italic">
                  “ {aiPraise} ”
                </p>
              )}
            </div>
            <button 
              onClick={fetchPraise}
              disabled={loading}
              className="px-10 py-4 bg-yellow-500 text-black font-black rounded-xl hover:scale-105 transition-all disabled:opacity-50"
            >
              再次获取宇宙级彩虹屁
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-10 border-t border-white/5 bg-black text-center text-gray-500 text-sm">
        <p>© 2024 王博弘粉丝团. 最终解释权归王博弘所有。</p>
        <p className="mt-2 text-xs">警告：持续点击屏幕可能导致烟花过载，帅到眩晕。</p>
      </footer>
    </div>
  );
};

const Card: React.FC<{ title: string; content: string; color: string }> = ({ title, content, color }) => (
  <div className="group relative p-1 rounded-3xl bg-white/5 hover:bg-white/10 transition-all duration-500 overflow-hidden cursor-default">
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
    <div className="relative p-8 space-y-4">
      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} mb-6 flex items-center justify-center text-2xl`}>✨</div>
      <h3 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">{title}</h3>
      <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
        {content}
      </p>
    </div>
  </div>
);

export default App;
