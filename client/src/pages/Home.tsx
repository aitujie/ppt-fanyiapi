import { Link } from "wouter";
import { useEffect, useRef } from "react";

export default function Home() {
  const sectionsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    sectionsRef.current.forEach(el => {
      if (el) {
        el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
      {/* Background blobs */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full mix-blend-screen filter blur-[120px] opacity-50 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-secondary/20 rounded-full mix-blend-screen filter blur-[120px] opacity-50 animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-accent/10 rounded-full mix-blend-screen filter blur-[120px] opacity-30 animate-blob"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
              <img src="/logo.png" alt="Logo" className="w-10 h-10 rounded-full" />
              <span className="font-bold text-lg tracking-tight text-white">AI PPT - FANYIAPI</span>
            </Link>
            
            <div className="hidden md:flex space-x-8">
              <a href="#work" className="text-gray-300 hover:text-primary transition-colors text-sm font-medium">精选案例</a>
              <a href="#services" className="text-gray-300 hover:text-primary transition-colors text-sm font-medium">服务流程</a>
              <a href="#testimonials" className="text-gray-300 hover:text-primary transition-colors text-sm font-medium">客户评价</a>
              <Link href="/about" className="text-gray-300 hover:text-primary transition-colors text-sm font-medium">关于我们</Link>
            </div>

            <div className="hidden md:flex">
              <a href="#contact" className="bg-white/10 hover:bg-primary hover:text-black text-white px-5 py-2 rounded-full text-sm font-medium transition-all border border-white/10 backdrop-blur-sm">
                预约咨询
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="z-10" ref={el => { if (el) sectionsRef.current[0] = el; }}>
              <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                接受 2025 年项目预订
              </div>
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-[1.1]">
                不仅是幻灯片，<br />
                更是<span className="text-gradient-primary">成交的故事</span>。
              </h1>
              <p className="text-lg text-gray-400 mb-8 max-w-lg leading-relaxed">
                我们将复杂的商业逻辑转化为极具视觉冲击力的演示体验。专为融资路演、产品发布会及高端企业内训打造。
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#work" className="bg-primary text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(204,255,0,0.3)]">
                  查看精选案例
                </a>
                <a href="#contact" className="px-8 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/10 transition-colors">
                  了解服务流程
                </a>
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center">
              {/* 3D PPT Mockup Display */}
              <div className="relative w-full max-w-[500px] animate-float">
                {/* Shadow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[40px] bg-primary/20 blur-3xl rounded-full"></div>
                
                {/* Main PPT Cover */}
                <div className="relative transform perspective-1000 hover:scale-105 transition-transform duration-700">
                  <div className="glass-card rounded-2xl overflow-hidden border-2 border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative group">
                    {/* PPT Cover Image */}
                    <div className="aspect-[16/10] relative bg-gradient-to-br from-gray-900 via-black to-gray-900">
                      <img 
                        src="/cover-laban-4.jpg" 
                        alt="拉班记谱法 PPT Design" 
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      
                      {/* Overlay gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      
                      {/* Floating elements */}
                      <div className="absolute top-6 right-6 w-16 h-16 rounded-xl bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center animate-pulse">
                        <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      
                      {/* Bottom info bar */}
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-primary text-xs font-bold mb-1 uppercase tracking-wider">Premium Design</div>
                            <div className="text-white font-bold text-lg">2025 Strategy Deck</div>
                          </div>
                          <div className="flex gap-2 items-end">
                            <div className="w-2 h-10 bg-primary/60 rounded-sm animate-pulse"></div>
                            <div className="w-2 h-16 bg-primary/80 rounded-sm animate-pulse" style={{animationDelay: '0.2s'}}></div>
                            <div className="w-2 h-12 bg-primary rounded-sm animate-pulse" style={{animationDelay: '0.4s'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-pulse"></div>
                  <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
                
                {/* Background slides stack effect */}
                <div className="absolute top-4 left-4 w-full h-full rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 -z-10 transform rotate-[-2deg]"></div>
                <div className="absolute top-8 left-8 w-full h-full rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 -z-20 transform rotate-[-4deg]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted by Section */}
      <section className="py-10 border-y border-white/5 bg-white/5 backdrop-blur-sm overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <p className="text-center text-sm text-gray-500 uppercase tracking-widest">Trusted by innovators</p>
        </div>
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-marquee whitespace-nowrap flex gap-16 items-center opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16">
                <span className="text-2xl font-bold">NVIDIA</span>
                <span className="text-2xl font-bold">TESLA</span>
                <span className="text-2xl font-bold">SHOPIFY</span>
                <span className="text-2xl font-bold">AIRBNB</span>
                <span className="text-2xl font-bold">STRIPE</span>
                <span className="text-2xl font-bold">NOTION</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12" ref={el => { if (el) sectionsRef.current[1] = el; }}>
            <div>
              <h2 className="text-4xl font-bold text-white mb-2">精选案例</h2>
              <p className="text-gray-400">Selected Works 2023-2024</p>
            </div>
            <a href="#" className="text-primary hover:text-white transition-colors flex items-center gap-2">
              查看全部 <span className="text-xl">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[300px]">
            <Link href="/project" className="glass-card rounded-2xl col-span-1 md:col-span-2 row-span-2 relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40" style={{backgroundImage: 'url(/cover-laban-1.png)'}}></div>
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                <span className="px-3 py-1 rounded-full border border-white/20 text-xs text-white mb-3 inline-block">学术与艺术</span>
                <h3 className="text-3xl font-bold text-white mb-2">拉班记谱法 Labanotation</h3>
                <p className="text-gray-400 max-w-md line-clamp-2">将复杂的动作分析系统转化为直观的视觉语言，为学术演示注入现代设计美学。</p>
              </div>
              <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/10 group-hover:bg-primary group-hover:text-black transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </div>
            </Link>

            <div className="glass-card rounded-2xl p-6 relative flex flex-col justify-between group hover:border-primary/50">
              <div className="w-full h-32 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg flex items-end justify-center p-4 gap-2">
                <div className="w-4 bg-primary/50 h-[40%] rounded-t-sm group-hover:h-[60%] transition-all duration-500"></div>
                <div className="w-4 bg-primary/70 h-[70%] rounded-t-sm group-hover:h-[90%] transition-all duration-500 delay-75"></div>
                <div className="w-4 bg-primary h-[50%] rounded-t-sm group-hover:h-[80%] transition-all duration-500 delay-150"></div>
              </div>
              <div>
                <h4 className="text-white font-bold mt-4">数据可视化</h4>
                <p className="text-xs text-gray-400 mt-1">将枯燥 Excel 转化为视觉语言</p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-secondary/10 group-hover:bg-secondary/20 transition-colors"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center">
                <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[12px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
              </div>
              <div className="absolute bottom-6 left-6">
                <h4 className="text-white font-bold">动态 Motion</h4>
                <p className="text-xs text-gray-400">发布会级别的转场动效</p>
              </div>
            </div>

            <div className="glass-card rounded-2xl col-span-1 md:col-span-2 relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-cover bg-center opacity-50 group-hover:opacity-30 transition-opacity" style={{backgroundImage: 'url(/cover-laban-5.jpg)'}}></div>
              <div className="absolute inset-0 flex flex-col justify-center px-8">
                <span className="text-primary text-sm font-bold mb-2">年度产品发布会</span>
                <h3 className="text-2xl font-bold text-white">Tech Summit Keynote 2024</h3>
              </div>
              <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-300">
                <span className="text-white border-b border-primary pb-1">查看案例</span>
              </div>
            </div>
            

          </div>
        </div>
      </section>

      {/* Services Showcase Section */}
      <section id="services" className="py-32 bg-gradient-to-b from-black via-gray-950 to-black relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20" ref={el => { if (el) sectionsRef.current[2] = el; }}>
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              展示服务
            </div>
            <h2 className="text-5xl lg:text-6xl font-black text-white mb-6">极具视觉冲击力的<br /><span className="text-gradient-primary">演示体验</span></h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-lg">从融资路演到产品发布，我们为您打造发布会级别的专业演示文稿</p>
          </div>

          {/* Service Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">1. 逻辑叙事</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                设计只是表象，逻辑才是核心。我们会梳理您的商业计划书，提炼最具说服力的故事线。
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl border border-white/10 hover:border-primary/30 transition-all group">
              <div className="w-14 h-14 bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">2. 视觉冲击</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                基于品牌 VI 定制视觉风格。深色模式、毛玻璃、3D 元素，让您的 PPT 达到发布会级别。
              </p>
            </div>

            <div className="glass-card p-8 rounded-2xl border-t-4 border-t-accent hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">3. 丝滑交互</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                利用平滑切换（Morph）和微动效引导观众视线，让演示过程像电影一样流畅。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12" ref={el => { if (el) sectionsRef.current[3] = el; }}>
          <h2 className="text-3xl font-bold text-white">客户怎么说</h2>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-8 px-4 sm:px-6 lg:px-8 snap-x">
          <div className="min-w-[350px] glass-card p-8 rounded-2xl snap-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="User" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-bold">David Chen</div>
                <div className="text-xs text-gray-500">CEO, NeuraLink Tech</div>
              </div>
            </div>
            <p className="text-gray-300 italic">"Alex 团队的设计彻底改变了我们的路演效果。投资人第一眼就被吸引住了，我们顺利拿到了 TS。"</p>
          </div>

          <div className="min-w-[350px] glass-card p-8 rounded-2xl snap-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="User" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-bold">Sarah Li</div>
                <div className="text-xs text-gray-500">Marketing Dir, Flow Inc</div>
              </div>
            </div>
            <p className="text-gray-300 italic">"交付速度惊人，而且审美非常在线。这不是普通的 PPT 美化，而是真正的设计咨询。"</p>
          </div>

          <div className="min-w-[350px] glass-card p-8 rounded-2xl snap-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                <img src="https://randomuser.me/api/portraits/men/86.jpg" alt="User" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-bold">James Wang</div>
                <div className="text-xs text-gray-500">Founder, CryptoBase</div>
              </div>
            </div>
            <p className="text-gray-300 italic">"完美的深色模式设计，非常符合我们 Web3 产品的调性。强烈推荐。"</p>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="py-24 border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10" ref={el => { if (el) sectionsRef.current[4] = el; }}>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            准备好<span className="text-primary">惊艳全场</span>了吗？
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            2025年还有 11 个排期名额。
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12">
            <button 
              onClick={() => {
                navigator.clipboard.writeText('fanyiapi');
                alert('微信号已复制: fanyiapi');
              }}
              className="bg-primary text-black px-10 py-4 rounded-full font-bold text-xl hover:scale-105 transition-transform w-full md:w-auto"
            >
              微信咨询
            </button>
            <a href="https://fast42dch8y.feishu.cn/docx/DiL7dHBaxoufNjxZVnqcV2Grnqf" target="_blank" rel="noopener noreferrer" className="text-white border-b border-white/30 hover:border-white pb-1 transition-colors">
              查看作品集
            </a>
          </div>

          {/* WeChat Lead Generation */}
          <div className="mt-16 mb-12 glass-card p-8 rounded-2xl max-w-md mx-auto border-2 border-primary/30">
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
          
          <div className="mt-20 flex justify-between items-center text-xs text-gray-600 border-t border-white/5 pt-8">
            <div>&copy; 2025 Alex Presentation Design. All Rights Reserved.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">WeChat</a>
              <a href="#" className="hover:text-white">LinkedIn</a>
              <a href="#" className="hover:text-white">Behance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
