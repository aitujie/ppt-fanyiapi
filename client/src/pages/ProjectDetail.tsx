import { Link } from "wouter";

export default function ProjectDetail() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-white/10 group-hover:bg-primary flex items-center justify-center text-white group-hover:text-black transition-colors">←</div>
            <span className="font-bold text-sm">返回首页</span>
          </Link>
          <div className="text-sm text-gray-500">Project: Labanotation System</div>
        </div>
      </nav>

      {/* Header */}
      <header className="pt-40 pb-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-primary font-mono text-sm tracking-wider mb-4 block">学术与艺术的视觉化重构</span>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            拉班记谱法<br />
            <span className="text-gray-500">动作分析与记录系统</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            如何将一套复杂的"动作乐谱"转化为直观的视觉语言？我们将抽象的身体律动符号化，为《拉班记谱法》第四版打造了这套极简主义演示系统。
          </p>
        </div>
      </header>

      {/* Content Section */}
      <section className="py-10 bg-card/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="rounded-xl overflow-hidden border border-white/10 group">
              <div className="aspect-video bg-[#F0F2F5] relative p-12 flex flex-col justify-center text-black">
                <div className="text-xs text-blue-600 font-bold mb-4 tracking-widest">THEME: BOOK & DANCE</div>
                <h2 className="text-5xl font-black mb-2">拉班<br />记谱法</h2>
                <div className="w-12 h-1 bg-blue-600 my-6"></div>
                <p className="text-sm text-gray-600">动作的语言与乐章</p>
                <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-white/50 to-transparent"></div>
                <img src="https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?auto=format&fit=crop&w=800&q=80" className="absolute right-[-50px] bottom-[-20px] w-64 h-auto mix-blend-multiply opacity-20 grayscale" alt="Dancer" />
              </div>
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#050A30] p-12 flex flex-col justify-center relative">
              <h3 className="text-3xl font-bold text-white mb-8">寻求一种<br />通用"乐谱"</h3>
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="text-4xl mb-2">🎵</div>
                  <div className="text-xs text-gray-400">传统音乐乐谱</div>
                </div>
                <div className="h-12 w-[1px] bg-white/20"></div>
                <div className="text-center">
                  <div className="text-4xl mb-2">💃</div>
                  <div className="text-xs text-white font-bold">拉班记谱法</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="glass p-8 rounded-xl">
              <div className="h-40 flex justify-center items-center mb-6 border-b border-white/5 pb-6">
                <div className="flex gap-2 h-full items-end opacity-80">
                  <div className="w-1 h-32 bg-gray-600"></div>
                  <div className="w-1 h-40 bg-primary shadow-[0_0_10px_#CCFF00]"></div>
                  <div className="w-1 h-32 bg-gray-600"></div>
                </div>
              </div>
              <h4 className="text-lg font-bold mb-2">结构可视化</h4>
              <p className="text-sm text-gray-400">还原垂直三线谱表(Stave)，以中轴线为核心，精确划分身体栏、手臂栏与头部栏。</p>
            </div>

            <div className="glass p-8 rounded-xl">
              <div className="h-40 flex justify-center items-center gap-4 mb-6 border-b border-white/5 pb-6">
                <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-white"></div>
                <div className="w-6 h-6 bg-white/20 border border-white"></div>
                <div className="w-6 h-6 bg-white"></div>
              </div>
              <h4 className="text-lg font-bold mb-2">符号语义化</h4>
              <p className="text-sm text-gray-400">形状代表方向（三角形向前），阴影代表水平（实心为低位）。让设计语言服务于信息逻辑。</p>
            </div>

            <div className="glass p-8 rounded-xl">
              <div className="h-40 flex justify-center items-center mb-6 border-b border-white/5 pb-6">
                <div className="grid grid-cols-2 gap-2 w-full px-4">
                  <div className="bg-white/5 rounded p-2 text-center text-xs">医学</div>
                  <div className="bg-white/5 rounded p-2 text-center text-xs">AI Data</div>
                  <div className="bg-white/5 rounded p-2 text-center text-xs">机器人</div>
                  <div className="bg-white/5 rounded p-2 text-center text-xs">人类学</div>
                </div>
              </div>
              <h4 className="text-lg font-bold mb-2">应用场景化</h4>
              <p className="text-sm text-gray-400">展示从物理疗法到 AI 动作捕捉的跨学科应用，提升演示文稿的商业价值感。</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden relative group">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all z-10"></div>
            <div className="bg-white text-black p-16 text-center">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-4xl font-black mb-6">"一个五岁的孩子都可以读懂"</h3>
                <div className="w-24 h-1 bg-black mx-auto mb-8"></div>
                <p className="text-lg text-gray-600">
                  我们的设计原则：最为简洁、最为直接。<br />
                  去除所有装饰性噪音，只保留核心的动作逻辑。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-8">喜欢这个风格？</h2>
        <div className="flex justify-center gap-4 flex-wrap px-4">
          <a href="/#contact" className="bg-primary text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">
            预约类似设计
          </a>
          <a href="/#work" className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
            查看更多案例
          </a>
        </div>

        {/* WeChat Lead Generation */}
        <div className="mt-16 glass-card p-8 rounded-2xl max-w-md mx-auto border-2 border-primary/30">
          <div className="flex items-center justify-center gap-4 mb-4">
            <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
            </svg>
            <div className="text-left">
              <div className="text-white font-bold text-lg">微信咨询</div>
              <div className="text-gray-400 text-sm">添加微信获取更多案例</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg inline-block">
            <div className="text-2xl font-black text-black tracking-wider">fanyiapi</div>
          </div>
          <p className="text-xs text-gray-500 mt-4">扫码或搜索微信号添加</p>
        </div>
      </section>
    </div>
  );
}
