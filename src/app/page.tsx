"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import ParticleBackground from "@/components/ParticleBackground";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  const [typingText, setTypingText] = useState("");
  
  // ระบบ State สำหรับจัดการ Modal เปิด-ปิดรูปภาพ
  const [activeModal, setActiveModal] = useState<"speaker" | "cctv" | null>(null);
  const [viewerImage, setViewerImage] = useState<string | null>(null);

  // ล็อกหน้าจอไม่ให้เลื่อนเวลาเปิดดูรูป
  useEffect(() => {
    if (activeModal || viewerImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [activeModal, viewerImage]);

  useEffect(() => {
    AOS.init({ duration: 800, offset: 100, once: false });

    const words = ["ผู้พัฒนา Mizaki AI ChatBot", "Developers", "เจ้าของโปรแกรม Omira"];
    let i = 0; let j = 0; let isDeleting = false; let timeoutId: NodeJS.Timeout;

    const typeWriter = () => {
      const currentWord = words[i];
      setTypingText(currentWord.substring(0, j));

      if (!isDeleting && j < currentWord.length) {
        j++; timeoutId = setTimeout(typeWriter, 100);
      } else if (isDeleting && j > 0) {
        j--; timeoutId = setTimeout(typeWriter, 50);
      } else {
        isDeleting = !isDeleting;
        if (!isDeleting) i = (i + 1) % words.length;
        timeoutId = setTimeout(typeWriter, 1500);
      }
    };
    timeoutId = setTimeout(typeWriter, 100);

    const multiSkillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const slices = entry.target.querySelectorAll('.multi-slice');
          slices.forEach((slice: any) => {
            if (slice.dataset.animated === 'true') return;
            slice.dataset.animated = 'true';
            const targetLength = parseFloat(slice.getAttribute('data-length') || "0");
            slice.style.strokeDasharray = `${targetLength} ${100 - targetLength}`;
          });
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.donut-container').forEach(el => multiSkillObserver.observe(el));

    const numberObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          if (el.dataset.animated === 'true') return;
          el.dataset.animated = 'true';
          const target = parseInt(el.getAttribute('data-target') || "0");
          const duration = 1000;
          let startTimestamp: number | null = null;
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeOut = progress * (2 - progress);
            el.innerText = Math.floor(easeOut * target).toString();
            if (progress < 1) window.requestAnimationFrame(step);
            else el.innerText = target.toString();
          };
          window.requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.skill-number').forEach(el => numberObserver.observe(el));

    return () => {
      clearTimeout(timeoutId);
      multiSkillObserver.disconnect();
      numberObserver.disconnect();
    };
  }, []);

  return (
    <main className="relative">
      <ParticleBackground />

      <nav className="fixed w-full z-50 glass top-0 transition-all duration-300 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary tracking-wider">
            KING<span className="text-white">.DEV</span>
          </a>
          <div className="hidden md:flex space-x-8 text-sm font-light">
            <a href="#about" className="hover:text-primary transition">เกี่ยวกับฉัน</a>
            <a href="#skills" className="hover:text-primary transition">ทักษะ</a>
            <a href="#portfolio" className="hover:text-primary transition">ผลงาน</a>
            <a href="#gallery" className="hover:text-primary transition">แกลลอรี่</a>
          </div>
          <button onClick={() => window.print()} className="border border-primary text-primary px-4 py-1 rounded-full text-xs hover:bg-primary hover:text-white transition no-print">
            <i className="fas fa-file-pdf mr-1"></i> Save PDF
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20" id="home">
        <div className="text-center px-4 max-w-4xl mx-auto" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <div className="relative w-40 h-40 mx-auto mb-6 rounded-full p-1 bg-gradient-to-r from-primary to-secondary animate-float">
            <Image src="/image/me.webp" alt="Profile" width={160} height={160} className="w-full h-full rounded-full bg-black object-cover p-1" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">สวัสดี ฉันชื่อ  <span className="text-primary text-neon">คิง</span></h1>
          <p className="text-xl text-gray-400 mb-2">นาย ณรงค์กร วุฒิสาร</p>
          <h2 className="text-xl md:text-3xl text-gray-400 mb-8 h-8">ผมเป็น <span className="text-secondary font-mono">{typingText}</span><span className="animate-pulse">|</span></h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="px-8 py-3 bg-primary hover:bg-violet-700 text-white rounded-full font-semibold transition shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              ติดต่อฉัน
            </a>
            <a href="#portfolio" className="px-8 py-3 glass hover:bg-white/10 rounded-full font-semibold transition border border-white/20">
              ดูผลงาน
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div data-aos="zoom-in-right">
            <h3 className="text-3xl font-bold mb-6 text-neon"><i className="fas fa-user-astronaut mr-2"></i> เกี่ยวกับฉัน</h3>
            <div className="glass p-8 rounded-2xl">
              <p className="text-gray-300 leading-relaxed mb-4">
                สวัสดีครับ ผมชื่อ <strong>คิง (ณรงค์กร วุฒิสาร)</strong> อายุ 21 ปี เกิดวันที่ 13 มิถุนายน 2548
                มีความหลงใหลในด้าน <strong className="text-secondary">IoT & Electronics</strong> และการเขียนโปรแกรม
                ผมมีความเชี่ยวชาญพิเศษในการใช้งานบอร์ด Arduino, ESP8266, ESP32, Raspberry Pi
                รวมถึงการซ่อมบำรุงอุปกรณ์อิเล็กทรอนิกส์ต่างๆ
              </p>
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <span className="block text-xs text-gray-500 uppercase">ความสนใจหลัก</span>
                  <span className="text-lg font-bold">งานซ่อมอุปกรณ์อิเล็กทรอนิกส์ และงาน IoT</span>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 uppercase">สถานะ</span>
                  <span className="text-lg font-bold">กำลังศึกษา ...</span>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-anchor-placement="top-bottom">
            <h3 className="text-3xl font-bold mb-6 text-neon"><i className="fas fa-graduation-cap mr-2"></i> ประวัติการศึกษา</h3>
            <div className="relative pl-8 border-l-2 border-primary/30 space-y-8 max-h-[500px] overflow-y-auto custom-scrollbar pr-4 pb-4">
              <div className="relative group">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-primary border-4 border-dark group-hover:scale-125 transition"></span>
                <h4 className="text-lg font-bold text-white">ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)</h4>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/50">สำเร็จการศึกษา</span>
                <p className="text-gray-300 mt-2 font-semibold"><i className="fas fa-school text-primary mr-1"></i> วิทยาลัยการอาชีพห้วยผึ้ง</p>
                <p className="text-gray-400 text-sm mt-1">ศึกษาต่อเนื่องทั้งระดับ ปวส.1 และ ปวส.2 ที่สถาบันแห่งนี้</p>
              </div>
              <div className="relative group">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-gray-600 border-4 border-dark group-hover:bg-primary transition"></span>
                <h4 className="text-lg font-bold text-white">ระดับประกาศนียบัตรวิชาชีพ (ปวช.)</h4>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/50">สำเร็จการศึกษา</span>
                <p className="text-gray-300 mt-2 font-semibold"><i className="fas fa-school text-primary mr-1"></i> วิทยาลัยการอาชีพห้วยผึ้ง</p>
                <p className="text-gray-400 text-sm mt-1">ศึกษาตั้งแต่ระดับชั้น ปวช. 1 ถึง ปวช. 3</p>
              </div>
              <div className="relative group">
                <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full bg-gray-600 border-4 border-dark group-hover:bg-primary transition"></span>
                <h4 className="text-lg font-bold text-white">ระดับมัธยมศึกษาตอนต้น (ม.1 - ม.3)</h4>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded bg-gray-700 text-gray-300 border border-gray-600">สำเร็จการศึกษา</span>
                <ul className="text-gray-400 text-sm mt-3 space-y-2 border-l-2 border-gray-700 pl-3 ml-1">
                  <li><span className="text-white font-medium">ม.2 (เทอม 2) - ม.3:</span> โรงเรียนคำบงพิทยาคม</li>
                  <li><span className="text-white font-medium">ม.1 - ม.2 (เทอม 1):</span> โรงเรียนบ้านลาดกระทิง</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-16 text-center text-neon" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <i className="fas fa-chart-pie mr-2"></i> ทักษะและความสามารถ
        </h3>
        <div className="grid md:grid-cols-2 gap-12">
          <div data-aos="fade-right">
            <h4 className="text-2xl font-semibold mb-6 text-white border-l-4 border-primary pl-3">💻 การเขียนโปรแกรม</h4>
            <div className="flex flex-col sm:flex-row items-center gap-8 bg-gray-900/50 p-6 rounded-2xl border border-gray-800 mb-8 donut-container">
              <div className="relative w-48 h-48 flex-shrink-0">
                <svg viewBox="0 0 42 42" className="w-full h-full drop-shadow-2xl transform -rotate-90">
                  <circle cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#1f2937" strokeWidth="6"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#8b5cf6" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="25" data-length="19.66"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#f97316" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="4.34" data-length="19.25"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#4ade80" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="-15.91" data-length="17.60"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#facc15" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="-34.51" data-length="16.36"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#60a5fa" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="-51.87" data-length="10.98"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#ef4444" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="-63.85" data-length="10.15"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Programming</span>
                </div>
              </div>
              <div className="flex-1 w-full space-y-2.5">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#8b5cf6] shadow-[0_0_8px_#8b5cf6]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">CSS</span></div>
                  <span className="text-[#8b5cf6] font-bold"><span className="skill-number" data-target="100">0</span>%</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">HTML</span></div>
                  <span className="text-[#f97316] font-bold"><span className="skill-number" data-target="98">0</span>%</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">C#</span></div>
                  <span className="text-[#4ade80] font-bold"><span className="skill-number" data-target="90">0</span>%</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#facc15] shadow-[0_0_8px_#facc15]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">JavaScript</span></div>
                  <span className="text-[#facc15] font-bold"><span className="skill-number" data-target="84">0</span>%</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">Python</span></div>
                  <span className="text-[#60a5fa] font-bold"><span className="skill-number" data-target="58">0</span>%</span>
                </div>
              </div>
            </div>

            <h4 className="text-2xl font-semibold mt-12 mb-6 text-white border-l-4 border-secondary pl-3">🗣️ ทักษะด้านภาษา</h4>
            <div className="flex flex-col sm:flex-row items-center gap-8 bg-gray-900/50 p-6 rounded-2xl border border-gray-800 donut-container">
              <div className="relative w-36 h-36 flex-shrink-0">
                <svg viewBox="0 0 42 42" className="w-full h-full drop-shadow-2xl transform -rotate-90">
                  <circle cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#1f2937" strokeWidth="6"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#06b6d4" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="25" data-length="73.63"></circle>
                  <circle className="multi-slice transition-all duration-1000 ease-out" cx="21" cy="21" r="15.91549431" fill="transparent" stroke="#2dd4bf" strokeWidth="6" strokeDasharray="0 100" strokeDashoffset="-49.63" data-length="24.37"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest">Languages</span>
                </div>
              </div>
              <div className="flex-1 w-full space-y-4">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#06b6d4] shadow-[0_0_8px_#06b6d4]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">ภาษาไทย</span></div>
                  <span className="text-[#06b6d4] font-bold">Native (<span className="skill-number" data-target="100">0</span>%)</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-2"><span className="w-3.5 h-3.5 rounded-full bg-[#2dd4bf] shadow-[0_0_8px_#2dd4bf]"></span><span className="text-gray-300 font-medium group-hover:text-white transition">ภาษาอังกฤษ</span></div>
                  <span className="text-[#2dd4bf] font-bold"><span className="skill-number" data-target="34">0</span>%</span>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-left">
            <h4 className="text-2xl font-semibold mb-6 text-white border-l-4 border-purple-500 pl-3">🔌 IoT & Hardware</h4>
            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800 mb-8">
              <p className="text-gray-400 text-sm mb-4">เชี่ยวชาญการใช้งานและการเขียนโปรแกรมควบคุมบอร์ดต่างๆ</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/30 transition text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium"><i className="fas fa-microchip mr-1"></i> Arduino IDE</span>
                <span className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/30 transition text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium"><i className="fas fa-wifi mr-1"></i> ESP8266</span>
                <span className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/30 transition text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium"><i className="fas fa-wifi mr-1"></i> ESP32</span>
                <span className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/30 transition text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium"><i className="fas fa-memory mr-1"></i> Arduino R3</span>
                <span className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/30 transition text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium"><i className="fab fa-raspberry-pi mr-1"></i> Raspberry Pi</span>
                <span className="px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/30 transition text-purple-400 border border-purple-500/30 rounded-lg text-sm font-medium"><i className="fas fa-network-wired mr-1"></i> PLC</span>
              </div>
            </div>

            <h4 className="text-2xl font-semibold mb-6 text-white border-l-4 border-green-500 pl-3">🛠️ งานบริการและซ่อมบำรุง</h4>
            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
              <ul className="space-y-5">
                <li className="flex items-start group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mr-4 group-hover:bg-green-500/30 transition">
                    <i className="fas fa-volume-up text-green-500"></i>
                  </div>
                  <div className="flex-1 mt-1">
                    <h5 className="text-white font-medium">ซ่อมเครื่องเสียง / ลำโพง</h5>
                    <p className="text-gray-500 text-sm">วิเคราะห์อาการเสียและซ่อมบำรุงแผงวงจร</p>
                  </div>
                </li>
                <li className="flex items-start group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mr-4 group-hover:bg-green-500/30 transition">
                    <i className="fas fa-mobile-alt text-green-500"></i>
                  </div>
                  <div className="flex-1 mt-1">
                    <h5 className="text-white font-medium">ซ่อมโทรศัพท์มือถือ</h5>
                    <p className="text-gray-500 text-sm">เปลี่ยนหน้าจอ แบตเตอรี่ ซ่อมบอร์ด และแก้ปัญหา Software</p>
                  </div>
                </li>
                <li className="flex items-start group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mr-4 group-hover:bg-green-500/30 transition">
                    <i className="fas fa-desktop text-green-500"></i>
                  </div>
                  <div className="flex-1 mt-1">
                    <h5 className="text-white font-medium">ซ่อมคอมพิวเตอร์</h5>
                    <p className="text-gray-500 text-sm">ดูแลระบบ Hardware & Software, ลงวินโดวส์, จัดสเปค</p>
                  </div>
                </li>
                <li className="flex items-start group">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mr-4 group-hover:bg-green-500/30 transition">
                    <i className="fas fa-cube text-green-500"></i>
                  </div>
                  <div className="flex-1 mt-1">
                    <h5 className="text-white font-medium">ซ่อมเครื่องปริ้นเตอร์ & 3D Printer</h5>
                    <p className="text-gray-500 text-sm">ซ่อมกลไก เปลี่ยนหัวพิมพ์ และเซ็ตอัประบบพิมพ์ 3 มิติ</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-12 text-center text-neon" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
          <i className="fas fa-briefcase mr-2"></i> ผลงานและประสบการณ์
        </h3>

        <h4 className="text-2xl font-semibold mb-6 text-white border-l-4 border-primary pl-3" data-aos="fade-right">💻 ผลงานด้านซอฟต์แวร์</h4>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <a href="https://cx3dpint.netlify.app/" target="_blank" className="glass glass-card p-6 rounded-2xl block transition group" data-aos="zoom-in-up">
            <div className="h-48 bg-gray-900 rounded-xl mb-6 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-secondary transition">
              <i className="fas fa-cube text-6xl text-secondary group-hover:scale-110 transition duration-300"></i>
            </div>
            <h4 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-secondary transition">เว็บเช็คสถานะ งานซ่อมเครื่องพิมพ์ 3D</h4>
            <p className="text-gray-400 mb-4">ระบบสำหรับติดตามและตรวจสอบสถานะการซ่อมบำรุงเครื่องพิมพ์ 3 มิติ</p>
            <span className="text-sm text-secondary font-semibold"><i className="fas fa-external-link-alt mr-1"></i> เข้าชมเว็บไซต์</span>
          </a>

          <a href="https://omiraorganizer.netlify.app/" target="_blank" className="glass glass-card p-6 rounded-2xl block transition group" data-aos="zoom-in-up" data-aos-delay="100">
            <div className="h-48 bg-gray-900 rounded-xl mb-6 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-primary transition">
              <i className="fas fa-folder-tree text-6xl text-primary group-hover:scale-110 transition duration-300"></i>
            </div>
            <h4 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-primary transition">โปรแกรมจัดระเบียบไฟล์ Omira</h4>
            <p className="text-gray-400 mb-4">เครื่องมือช่วยจัดหมวดหมู่และจัดการไฟล์ในเครื่องให้เป็นระเบียบอย่างอัตโนมัติ</p>
            <span className="text-sm text-primary font-semibold"><i className="fas fa-external-link-alt mr-1"></i> เข้าชมโปรแกรม</span>
          </a>
        </div>

        <h4 className="text-2xl font-semibold mb-6 text-white border-l-4 border-secondary pl-3" data-aos="fade-right">🏢 ประสบการณ์และโปรเจกต์อื่นๆ</h4>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div onClick={() => setActiveModal("speaker")} className="glass glass-card p-6 rounded-2xl block transition group cursor-pointer" data-aos="zoom-in-up">
            <div className="h-32 bg-gray-900 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-purple-500 transition relative">
              <i className="fas fa-volume-up text-5xl text-purple-500 group-hover:scale-110 transition duration-300"></i>
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-white text-xs font-bold bg-purple-600/90 px-3 py-1.5 rounded-full"><i className="fas fa-search-plus mr-1"></i>ดูรูป 10 รูป</span>
              </div>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">ลำโพงบลูทูธ (ปวส.)</h4>
            <p className="text-gray-400 mb-4 text-xs">โปรเจกต์จบการศึกษา ออกแบบและประกอบชิ้นส่วนด้วยตนเอง</p>
            <span className="inline-block text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/50"><i className="fas fa-images mr-1"></i> แกลลอรี่</span>
          </div>

          <div className="glass glass-card p-6 rounded-2xl block transition group" data-aos="zoom-in-up" data-aos-delay="100">
            <div className="h-32 bg-gray-900 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-pink-500 transition">
              <i className="fas fa-film text-5xl text-pink-500 group-hover:scale-110 transition duration-300"></i>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Fuyuri Production</h4>
            <p className="text-gray-400 mb-4 text-xs">โปรเจกต์ด้าน Studio Entertainment ผลิตสื่อและคอนเทนต์</p>
            <span className="inline-block text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/50"><i className="fas fa-spinner fa-spin mr-1"></i> กำลังดำเนินการ</span>
          </div>

          <div onClick={() => setActiveModal("cctv")} className="glass glass-card p-6 rounded-2xl block transition group cursor-pointer" data-aos="zoom-in-up" data-aos-delay="200">
            <div className="h-32 bg-gray-900 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-teal-500 transition relative">
              <i className="fas fa-video text-5xl text-teal-500 group-hover:scale-110 transition duration-300"></i>
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                <span className="text-white text-xs font-bold bg-teal-600/90 px-3 py-1.5 rounded-full"><i className="fas fa-search-plus mr-1"></i>ดูรูป 10 รูป</span>
              </div>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">วิทยากร โรงเรียนบ้านชาด</h4>
            <p className="text-gray-400 mb-4 text-xs">ประสบการณ์สอนระยะสั้น หัวข้อ: การติดตั้งกล้องวงจรปิด</p>
            <span className="inline-block text-xs px-2 py-1 rounded-full bg-teal-500/20 text-teal-400 border border-teal-500/50"><i className="fas fa-images mr-1"></i> แกลลอรี่</span>
          </div>

          <div className="glass glass-card p-6 rounded-2xl block transition group" data-aos="zoom-in-up" data-aos-delay="300">
            <div className="h-32 bg-gray-900 rounded-xl mb-4 flex items-center justify-center overflow-hidden border border-gray-700 group-hover:border-green-500 transition">
              <i className="fas fa-tools text-5xl text-green-500 group-hover:scale-110 transition duration-300"></i>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">IT Internship</h4>
            <p className="text-gray-400 mb-4 text-xs">ผ่านการฝึกงานด้าน IT (Service & Maintenance) ที่ Advice สาขาสมเด็จ</p>
            <span className="inline-block text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/50"><i className="fas fa-check-circle mr-1"></i> ฝึกงานแล้ว</span>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-4 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold mb-10 text-center text-neon" data-aos="fade-up"><i className="fas fa-camera-retro mr-2"></i> แกลลอรี่</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <div key={num} onClick={() => setViewerImage(`/image/gallery/${num}.webp`)} className="aspect-square bg-gray-800 rounded-xl glass-card overflow-hidden group relative cursor-pointer" data-aos="zoom-in-up" data-aos-delay={(num % 4) * 100}>
              <img src={`/image/gallery/${num}.webp`} alt={`Gallery ${num}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <i className="fas fa-expand text-3xl text-white"></i>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modals สำหรับโปรเจกต์ลำโพง */}
      {activeModal === "speaker" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-opacity duration-300" onClick={() => setActiveModal(null)}>
          <div className="glass w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative custom-scrollbar transform transition-transform duration-300" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition bg-gray-800 hover:bg-red-500 p-2 rounded-full w-10 h-10 flex items-center justify-center z-10">
              <i className="fas fa-times text-xl"></i>
            </button>
            <h3 className="text-2xl md:text-3xl font-bold text-neon mb-2 mt-2"><i className="fas fa-volume-up mr-2 text-purple-500"></i> ลำโพงบลูทูธ</h3>
            <p className="text-gray-400 mb-6">ภาพบรรยากาศการทำโปรเจกต์และผลงานสำเร็จรูป (10 ภาพ) <span className="text-white text-xs bg-purple-600/50 px-2 py-1 rounded ml-2">คลิกที่รูปเพื่อขยายเต็มจอ</span></p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <div key={num} onClick={() => setViewerImage(`/image/project/${num}.webp`)} className="aspect-square bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden border border-gray-700 hover:border-purple-500 transition cursor-pointer relative group">
                  <img src={`/image/project/${num}.webp`} alt={`ลำโพง ${num}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                    <i className="fas fa-expand text-2xl text-white"></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modals สำหรับกล้องวงจรปิด */}
      {activeModal === "cctv" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-opacity duration-300" onClick={() => setActiveModal(null)}>
          <div className="glass w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 relative custom-scrollbar transform transition-transform duration-300" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white transition bg-gray-800 hover:bg-red-500 p-2 rounded-full w-10 h-10 flex items-center justify-center z-10">
              <i className="fas fa-times text-xl"></i>
            </button>
            <h3 className="text-2xl md:text-3xl font-bold text-neon mb-2 mt-2"><i className="fas fa-video mr-2 text-teal-500"></i> สอนระยะสั้น โรงเรียนบ้านชาด</h3>
            <p className="text-gray-400 mb-6">ภาพบรรยากาศการสอนติดตั้งกล้องวงจรปิด (10 ภาพ) <span className="text-white text-xs bg-teal-600/50 px-2 py-1 rounded ml-2">คลิกที่รูปเพื่อขยายเต็มจอ</span></p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <div key={num} onClick={() => setViewerImage(`/image/cctv/${num}.jpg`)} className="aspect-square bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden border border-gray-700 hover:border-teal-500 transition cursor-pointer relative group">
                  <img src={`/image/cctv/${num}.jpg`} alt={`CCTV ${num}`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center"><i className="fas fa-expand text-2xl text-white"></i></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Image Viewer Modal */}
      {viewerImage && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 transition-opacity duration-300" onClick={() => setViewerImage(null)}>
          <button className="absolute top-6 right-6 text-white hover:text-red-500 transition p-2 w-12 h-12 flex items-center justify-center z-20" onClick={() => setViewerImage(null)}>
            <i className="fas fa-times text-3xl"></i>
          </button>
          <img src={viewerImage} alt="Zoomed View" className="max-w-full max-h-[90vh] object-contain transform transition-transform duration-300 rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}

    </main>
  );
}