import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <Link href="/" className="font-bold text-xl tracking-tight cursor-pointer">Alex.Design</Link>
          <div className="flex gap-8">
            <a href="/#work" className="text-sm text-gray-300 hover:text-white">案例</a>
            <a href="/#contact" className="text-sm px-4 py-2 bg-white/10 rounded-full hover:bg-primary hover:text-black transition-colors">联系</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-40 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary blur-[100px] opacity-20"></div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img src="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Alex Studio" className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700" />
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-xl backdrop-blur-md">
                <div className="text-primary font-mono text-xs mb-2">EST. 2017</div>
                <p className="text-sm">"好的设计是隐形的。我们消除噪音，让价值发声。"</p>
              </div>
            </div>
          </div>

          <div>
            <h1 className="text-5xl font-black mb-8">我们是演示策略家，<br />不只是设计师。</h1>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Alex Design 成立于硅谷，现专注于为中国高增长企业提供融资路演与发布会 Keynote 定制服务。
              </p>
              <p>
                由于背景横跨 <span className="text-white font-bold">视觉设计</span> 与 <span className="text-white font-bold">商业咨询</span>，我们深知投资人和观众想看什么。我们不只是美化 PPT，而是从逻辑结构开始，重塑您的叙事。
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-12">
              <div>
                <div className="text-3xl font-bold text-white mb-1">8+</div>
                <div className="text-xs text-gray-500">年行业经验</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">100%</div>
                <div className="text-xs text-gray-500">按时交付率</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">24h</div>
                <div className="text-xs text-gray-500">快速响应</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">合作流程</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors group">
              <div className="text-5xl font-black text-white/10 group-hover:text-primary/20 mb-4">01</div>
              <h3 className="font-bold mb-2">需求诊断</h3>
              <p className="text-xs text-gray-400">视频会议沟通，理解演示目的与受众画像。</p>
            </div>
            <div className="p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors group">
              <div className="text-5xl font-black text-white/10 group-hover:text-primary/20 mb-4">02</div>
              <h3 className="font-bold mb-2">逻辑梳理</h3>
              <p className="text-xs text-gray-400">提供文字版大纲 (Outline)，确定叙事结构。</p>
            </div>
            <div className="p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors group">
              <div className="text-5xl font-black text-white/10 group-hover:text-primary/20 mb-4">03</div>
              <h3 className="font-bold mb-2">视觉设计</h3>
              <p className="text-xs text-gray-400">关键页风格确认，全案设计展开。</p>
            </div>
            <div className="p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors group">
              <div className="text-5xl font-black text-white/10 group-hover:text-primary/20 mb-4">04</div>
              <h3 className="font-bold mb-2">动效交付</h3>
              <p className="text-xs text-gray-400">添加平滑切换与微动效，交付源文件。</p>
            </div>
          </div>
        </div>
      </section>

      {/* WeChat Lead Generation */}
      <section className="py-20 px-4">
        <div className="max-w-md mx-auto glass-card p-8 rounded-2xl border-2 border-primary/30 text-center">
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

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/5">
        <p className="text-gray-500 text-sm">&copy; 2025 Alex Presentation Design.</p>
      </footer>
    </div>
  );
}
