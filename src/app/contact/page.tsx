"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ParticleBackground from "@/components/ParticleBackground";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Contact() {
  const [isLoading, setIsLoading] = useState(true);
  const [copyToast, setCopyToast] = useState(false);

  useEffect(() => {
    // ระบบ Preloader หน่วงเวลา 1 วินาที
    const timer = setTimeout(() => {
      setIsLoading(false);
      
      // เมื่อโหลดเสร็จค่อยให้ AOS ทำงาน
      setTimeout(() => {
        AOS.init({ duration: 800, offset: 50, once: true });
      }, 100);
      
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // ฟังก์ชันคัดลอก WeChat ID
  const handleCopyWeChat = () => {
    navigator.clipboard.writeText("xialu200506cn").then(() => {
      setCopyToast(true);
      setTimeout(() => {
        setCopyToast(false);
      }, 2000);
    });
  };

  return (
    <main className={`relative min-h-screen flex flex-col items-center justify-center pt-20 pb-10 ${isLoading ? 'overflow-hidden' : ''}`}>
      
      {/* CSS สำหรับ Preloader (ใส่ไว้ในหน้านี้เลยเพื่อให้โหลดเร็ว) */}
      <style dangerouslySetInnerHTML={{__html: `
        .loader {
            width: 48px;
            height: 48px;
            display: inline-block;
            position: relative;
            transform: rotate(45deg);
        }
        .loader::before {
            content: '';  
            box-sizing: border-box;
            width: 24px;
            height: 24px;
            position: absolute;
            left: 0;
            top: -24px;
            animation: animloader 4s ease infinite;
        }
        .loader::after {
            content: '';  
            box-sizing: border-box;
            position: absolute;
            left: 0;
            top: 0;
            width: 24px;
            height: 24px;
            background: rgba(139, 92, 246, 0.85);
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
            animation: animloader2 2s ease infinite;
        }
        @keyframes animloader {
            0% { box-shadow: 0 24px rgba(255, 255, 255, 0), 24px 24px rgba(255, 255, 255, 0), 24px 48px rgba(255, 255, 255, 0), 0px 48px rgba(255, 255, 255, 0); }
            12% { box-shadow: 0 24px white, 24px 24px rgba(255, 255, 255, 0), 24px 48px rgba(255, 255, 255, 0), 0px 48px rgba(255, 255, 255, 0); }
            25% { box-shadow: 0 24px white, 24px 24px white, 24px 48px rgba(255, 255, 255, 0), 0px 48px rgba(255, 255, 255, 0); }
            37% { box-shadow: 0 24px white, 24px 24px white, 24px 48px white, 0px 48px rgba(255, 255, 255, 0); }
            50% { box-shadow: 0 24px white, 24px 24px white, 24px 48px white, 0px 48px white; }
            62% { box-shadow: 0 24px rgba(255, 255, 255, 0), 24px 24px white, 24px 48px white, 0px 48px white; }
            75% { box-shadow: 0 24px rgba(255, 255, 255, 0), 24px 24px rgba(255, 255, 255, 0), 24px 48px white, 0px 48px white; }
            87% { box-shadow: 0 24px rgba(255, 255, 255, 0), 24px 24px rgba(255, 255, 255, 0), 24px 48px rgba(255, 255, 255, 0), 0px 48px white; }
            100% { box-shadow: 0 24px rgba(255, 255, 255, 0), 24px 24px rgba(255, 255, 255, 0), 24px 48px rgba(255, 255, 255, 0), 0px 48px rgba(255, 255, 255, 0); }
        }
        @keyframes animloader2 {
            0% { transform: translate(0, 0) rotateX(0) rotateY(0); }
            25% { transform: translate(100%, 0) rotateX(0) rotateY(180deg); }
            50% { transform: translate(100%, 100%) rotateX(-180deg) rotateY(180deg); }
            75% { transform: translate(0, 100%) rotateX(-180deg) rotateY(360deg); }
            100% { transform: translate(0, 0) rotateX(0) rotateY(360deg); }
        }
      `}} />

      {/* Preloader Screen */}
      <div className={`fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center transition-opacity duration-500 ${isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <span className="loader"></span>
      </div>

      <ParticleBackground />

      <nav className="fixed w-full z-50 glass top-0 transition-all duration-300 px-6 py-4" data-aos={!isLoading ? "fade-down" : ""}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* ใช้ Link ของ Next.js เพื่อความรวดเร็วในการเปลี่ยนหน้า */}
          <Link href="/" className="text-xl font-bold text-white hover:text-primary transition flex items-center">
            <i className="fas fa-arrow-left mr-2"></i> กลับสู่หน้าหลัก
          </Link>
        </div>
      </nav>

      <div className="w-full max-w-5xl px-4 z-10 mt-8">
        <div className="text-center mb-12" data-aos={!isLoading ? "zoom-in" : ""}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-neon"><i className="fas fa-address-book mr-3"></i>ช่องทางการติดต่อ</h1>
          <p className="text-gray-400 text-lg">ยินดีที่ได้รู้จักครับ สามารถติดต่อผมผ่านช่องทางด้านล่างนี้ได้เลย</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <a href="tel:+66916664234" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="0">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-green-500/20 transition overflow-hidden">
              <i className="fas fa-phone-alt text-3xl text-green-400 group-hover:scale-110 transition"></i>
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">เบอร์โทรศัพท์</h4>
              <p className="text-white font-semibold group-hover:text-green-400 transition text-sm sm:text-base">+66 91-666-4234</p>
            </div>
          </a>

          <a href="mailto:nrngkhkrwuthisar6@gmail.com" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="100">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-red-500/20 transition overflow-hidden">
              <i className="fas fa-envelope text-3xl text-red-400 group-hover:scale-110 transition"></i>
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">อีเมล</h4>
              <p className="text-white font-semibold group-hover:text-red-400 transition text-sm break-all">ส่งอีเมลหาฉัน</p>
            </div>
          </a>

          <a href="https://line.me/ti/p/InfBs2YKYL" target="_blank" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="200">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-green-500/20 transition overflow-hidden">
              <img src="/image/me-ll.webp" alt="Line Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">Line</h4>
              <p className="text-white font-semibold group-hover:text-green-500 transition text-sm sm:text-base">เพิ่มเพื่อน</p>
            </div>
          </a>

          <a href="https://www.facebook.com/narongkon.hugme" target="_blank" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="0">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-blue-600/20 transition overflow-hidden">
              <img src="/image/me.webp" alt="Facebook Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">Facebook</h4>
              <p className="text-white font-semibold group-hover:text-blue-500 transition text-sm sm:text-base">Narongkon</p>
            </div>
          </a>

          <a href="https://www.instagram.com/xialu_fima/" target="_blank" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="100">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-pink-500/20 transition overflow-hidden">
              <img src="/image/me.webp" alt="Instagram Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">Instagram</h4>
              <p className="text-white font-semibold group-hover:text-pink-500 transition text-sm sm:text-base">@xialu_fima</p>
            </div>
          </a>

          <a href="https://discord.com/users/xialulu2005" target="_blank" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="200">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-indigo-500/20 transition overflow-hidden">
              <img src="/image/discord.webp" alt="Discord Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">Discord</h4>
              <p className="text-white font-semibold group-hover:text-indigo-400 transition text-sm sm:text-base">xialulu2005</p>
            </div>
          </a>

          <a href="https://www.tiktok.com/@narongkon_2005" target="_blank" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="0">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-gray-500/20 transition overflow-hidden">
              <img src="/image/me.webp" alt="TikTok Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">TikTok</h4>
              <p className="text-white font-semibold group-hover:text-gray-300 transition text-sm sm:text-base">@narongkon_2005</p>
            </div>
          </a>

          <a href="https://www.youtube.com/@mita-zumi.studio" target="_blank" className="glass glass-card p-6 rounded-2xl flex items-center transition group" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="100">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-red-600/20 transition overflow-hidden">
              <img src="/image/youtube-profile.webp" alt="YouTube Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">YouTube</h4>
              <p className="text-white font-semibold group-hover:text-red-500 transition text-sm sm:text-base">Mita-Zumi Studio</p>
            </div>
          </a>

          {/* WeChat Section (คลิกเพื่อคัดลอก) */}
          <div onClick={handleCopyWeChat} className="glass glass-card p-6 rounded-2xl flex items-center transition group cursor-pointer relative overflow-hidden" data-aos={!isLoading ? "fade-up" : ""} data-aos-delay="200">
            <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mr-4 group-hover:bg-green-500/20 transition overflow-hidden">
              <img src="/image/me-ll.webp" alt="WeChat Profile" className="w-full h-full object-cover group-hover:scale-110 transition" />
            </div>
            <div>
              <h4 className="text-xs text-gray-400 mb-1">WeChat ID</h4>
              <p className="text-white font-semibold group-hover:text-green-500 transition text-sm sm:text-base">xialu200506cn</p>
            </div>
            
            {/* โชว์ป้ายแจ้งเตือน "คัดลอกแล้ว" เมื่อกดคลิก */}
            <div className={`absolute top-2 right-2 text-xs bg-green-500 text-white px-2 py-1 rounded transition-opacity duration-300 ${copyToast ? 'opacity-100' : 'opacity-0'}`}>
              คัดลอกแล้ว!
            </div>
          </div>

        </div>
      </div>

    </main>
  );
}