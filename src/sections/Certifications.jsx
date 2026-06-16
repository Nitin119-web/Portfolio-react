import React from 'react'
import PixelSnow from '../components/PixelSnow'
import { FaExternalLinkAlt } from 'react-icons/fa'
import LeatherCardBackground from '../components/LeatherCardBackground'

// Import actual certificate images from assets
import roboticsImg from '../assets/robotics.png'
import hackodishaImg from '../assets/hackodisha.png'
import internshipImg from '../assets/internship.png'

const certificates = [
  {
    id: 1,
    title: "Summer Internship",
    issuer: "Corporate Tech Lab",
    sysId: "FILE // INTERN-STAMP",
    image: internshipImg,
    badgeColor: "#fbbf24", // Gold/Amber
    date: "STAMP // 2026.06",
    verifyUrl: internshipImg
  },
  {
    id: 2,
    title: "HackOdisha 3.0",
    issuer: "Odisha Dev Society",
    sysId: "FILE // HACK-ODISHA",
    image: hackodishaImg,
    badgeColor: "#fbbf24", // Gold/Amber
    date: "STAMP // 2025.02",
    verifyUrl: hackodishaImg
  },
  {
    id: 3,
    title: "Robotics Workshop",
    issuer: "VSSUT Robotics Society",
    sysId: "FILE // ROBOTICS-STAMP",
    image: roboticsImg,
    badgeColor: "#fbbf24", // Gold/Amber
    date: "STAMP // 2024.11",
    verifyUrl: roboticsImg
  }
]

const Certifications = () => {
  return (
    <section id="certifications" className="w-full relative py-12 flex flex-col items-center justify-center bg-black overflow-hidden border-b border-white/5">
      
      {/* PixelSnow Background Overlay covering the entire section */}
      <PixelSnow 
        color="#ffffff"
        flakeSize={0.01}
        minFlakeSize={1.25}
        pixelResolution={200}
        speed={1.25}
        density={0.3}
        direction={125}
        brightness={1}
        depthFade={8}
        farPlane={20}
        gamma={0.4545}
        variant="square"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 justify-center lg:justify-start mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_#34d399]" />
          <span className="text-sm sm:text-base font-mono tracking-widest text-emerald-400 uppercase font-bold">
            // 05. CERTIFICATIONS
          </span>
        </div>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-neutral-400 tracking-tight leading-tight mb-4 text-center lg:text-left">
          Verified Credentials
        </h2>
        
        <p className="text-xs sm:text-sm text-gray-400 max-w-2xl text-center lg:text-left mb-12 leading-relaxed mx-auto lg:mx-0">
          Professional development credentials and technical achievements registered across cloud architecture, algorithms, and full-stack systems.
        </p>

        {/* 3-Column Certificate Folders Grid (pt-12 provides buffer space for top tab and hover lift animations) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full pt-12 relative z-20">
          {certificates.map((cert) => (
            <div 
              key={cert.id}
              className="relative h-[290px] w-full flex flex-col justify-end group cursor-pointer"
              style={{ perspective: '1200px' }}
            >
              
              {/* Folder Back Panel (Procedural 3D Manila Cardboard) */}
              <div 
                className="absolute inset-0 border border-[#a2724c]/30 rounded-2xl rounded-tl-none shadow-[inset_0_1px_4px_rgba(255,255,255,0.25),inset_0_-1px_10px_rgba(0,0,0,0.12),0_12px_24px_rgba(0,0,0,0.3)] z-0 transition-colors duration-500 overflow-hidden group-hover:border-[#a2724c]/60" 
              >
                <LeatherCardBackground isFront={false} />
              </div>

              {/* Folder Index Tab */}
              <div className="absolute -top-[17px] left-0 h-[18px] px-4 bg-[#a2724c] border-t border-x border-[#a2724c]/50 rounded-t-lg text-[8px] font-mono tracking-widest text-amber-200 font-extrabold flex items-center justify-center uppercase select-none transition-colors duration-500 group-hover:border-[#a2724c]/70">
                {cert.sysId}
              </div>

              {/* Certificate Sheet (Middle Layer - slides out on hover) */}
              <div 
                className="absolute left-4 right-4 bottom-8 top-4 rounded-xl overflow-hidden border border-white/10 bg-neutral-950 shadow-md z-10 transform-gpu transition-all duration-500 ease-out origin-bottom group-hover:-translate-y-20 group-hover:scale-105 group-hover:rotate-[-2.5deg] group-hover:z-30 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.95),0_0_20px_rgba(245,158,11,0.15)]"
              >
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-contain bg-neutral-950 p-1"
                />
                {/* Visual tint overlay that fades on hover */}
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Folder Front Cover (Top Layer - opens forward slightly in 3D perspective - 3D Manila Cardboard) */}
              <div 
                className="absolute left-0 right-0 bottom-0 h-[52%] border-t border-[#a2724c]/30 rounded-b-2xl z-25 flex flex-col justify-between p-4 shadow-[inset_0_1px_4px_rgba(255,255,255,0.22),inset_0_-1px_10px_rgba(0,0,0,0.15),0_8px_16px_rgba(0,0,0,0.2)] transform-gpu transition-all duration-500 origin-bottom group-hover:rotateX(-12deg) group-hover:shadow-[0_-4px_10px_rgba(0,0,0,0.12)] overflow-hidden"
              >
                <LeatherCardBackground isFront={true} />

                {/* Cover Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2 relative z-20">
                  <span className="text-[9px] font-mono text-neutral-200/90 font-bold uppercase tracking-wide">{cert.issuer}</span>
                  <div className="flex items-center">
                    <span className="text-[8px] font-mono tracking-widest text-blue-300 font-extrabold shadow-[0_0_10px_rgba(59,130,246,0.25)]">◉ SECURE</span>
                  </div>
                </div>

                {/* Title Block */}
                <div className="my-auto py-1.5 relative z-20">
                  <h3 className="text-xs font-black text-white uppercase tracking-tight leading-tight drop-shadow-sm">
                    {cert.title}
                  </h3>
                  <span className="text-[7.5px] font-mono text-[#ff7878] font-bold uppercase mt-0.5 block">{cert.date}</span>
                </div>

                {/* Cover Action line */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10 relative z-20">
                  <span className="text-[7.5px] font-mono text-neutral-300/85 uppercase">SYSTEM LOG // VERIFIED</span>
                  <a 
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 py-1 px-2.5 rounded font-mono font-bold text-[8px] uppercase border border-amber-600/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500 hover:text-neutral-950 hover:border-amber-400 transition-all duration-300 cursor-pointer"
                  >
                    <FaExternalLinkAlt className="text-[7px]" />
                    Open File
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Certifications
