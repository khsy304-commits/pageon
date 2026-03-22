'use client';

import { motion } from 'framer-motion';
import HeroBackground from '@/components/HeroBackground';


export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: '#07070E' }}
    >
      {/* ── 1. Canvas particle network ─────────────────────── */}
      <HeroBackground />

      {/* ── 2. Perspective grid (Tron floor) ───────────────── */}
      <div
        className="animate-grid-scroll absolute bottom-0 left-0 right-0 h-[45%] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(37,99,235,0.18) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37,99,235,0.10) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          transform: 'perspective(700px) rotateX(58deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 80%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 80%)',
        }}
      />

      {/* ── 3. Orbital decorative rings (right side) ────────── */}
      <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[340px] h-[340px] pointer-events-none hidden lg:block">
        {/* Outer slow ring */}
        <div
          className="animate-orbit-slow absolute inset-0 rounded-full"
          style={{ border: '1px solid rgba(37,99,235,0.18)' }}
        />
        {/* Mid ring CW */}
        <div
          className="animate-orbit-cw absolute inset-[40px] rounded-full"
          style={{ border: '1px dashed rgba(96,165,250,0.15)' }}
        />
        {/* Inner ring CCW */}
        <div
          className="animate-orbit-ccw absolute inset-[80px] rounded-full"
          style={{ border: '1px solid rgba(37,99,235,0.22)' }}
        />
        {/* Centre glow dot */}
        <div
          className="absolute inset-[155px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(37,99,235,0.5) 0%, transparent 70%)',
            boxShadow: '0 0 30px rgba(37,99,235,0.4)',
          }}
        />
        {/* Orbit dot CW */}
        <div
          className="animate-orbit-cw absolute inset-0 rounded-full"
          style={{ borderTop: '2px solid transparent' }}
        >
          <div
            className="absolute -top-1 left-1/2 w-2.5 h-2.5 rounded-full -translate-x-1/2"
            style={{ backgroundColor: '#60A5FA', boxShadow: '0 0 10px #3B82F6' }}
          />
        </div>
        {/* Orbit dot CCW inner */}
        <div
          className="animate-orbit-ccw absolute inset-[80px] rounded-full"
        >
          <div
            className="absolute -top-1 left-1/2 w-1.5 h-1.5 rounded-full -translate-x-1/2"
            style={{ backgroundColor: '#A5B4FC', boxShadow: '0 0 8px #818CF8' }}
          />
        </div>
      </div>

      {/* ── 4. Horizontal scan line ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="animate-scan absolute left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(37,99,235,0.35), transparent)' }}
        />
      </div>

      {/* ── 5. Blue radial glow orbs ─────────────────────────── */}
      <div
        className="animate-glow absolute -top-20 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.11) 0%, transparent 65%)' }}
      />
      <div
        className="animate-glow absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(96,165,250,0.06) 0%, transparent 65%)',
          animationDelay: '2.5s',
        }}
      />

      {/* ── 6. Text-side readability gradient (subtle – lets particles show through) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(to right, rgba(7,7,14,0.42) 0%, rgba(7,7,14,0.28) 45%, rgba(7,7,14,0.08) 100%),
            linear-gradient(to top, rgba(7,7,14,0.5) 0%, transparent 35%)
          `,
        }}
      />

      {/* ── 7. Content ───────────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: Copy */}
          <div style={{ background: 'radial-gradient(ellipse 110% 90% at 40% 50%, rgba(7,7,14,0.55) 0%, transparent 75%)' }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 border text-sm font-medium"
                style={{
                  borderColor: 'rgba(37,99,235,0.45)',
                  backgroundColor: 'rgba(37,99,235,0.1)',
                  color: '#93C5FD',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                }}
              >
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                프리미엄 랜딩페이지 스튜디오
              </div>
            </motion.div>

            <motion.h1
              className="font-extrabold leading-[1.08] tracking-tight mb-6"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <span
                className="block text-white text-5xl sm:text-6xl lg:text-[68px]"
                style={{ textShadow: '0 2px 30px rgba(0,0,0,0.8)' }}
              >
                페이지 하나로
              </span>
              <span
                className="block text-5xl sm:text-6xl lg:text-[68px]"
                style={{
                  background: 'linear-gradient(135deg, #93C5FD 0%, #60A5FA 40%, #2563EB 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 20px rgba(37,99,235,0.5))',
                }}
              >
                브랜드를 바꿉니다
              </span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl leading-relaxed mb-10 max-w-lg"
              style={{
                color: '#CBD5E1',
                textShadow: '0 1px 12px rgba(0,0,0,0.9)',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              첫인상은 3초 안에 결정됩니다.
              <br />
              고객이 신뢰하고, 문의하게 되는 랜딩페이지를
              <br />
              PageOn이 만들어드립니다.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl text-base font-bold transition-all btn-glow active:scale-95">
                무료 상담 시작하기 →
              </button>
              <button
                className="border text-slate-200 hover:text-white hover:border-blue-500 px-8 py-4 rounded-xl text-base font-semibold transition-all"
                style={{
                  borderColor: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  backgroundColor: 'rgba(255,255,255,0.04)',
                }}
              >
                포트폴리오 보기
              </button>
            </motion.div>

          </div>

          {/* RIGHT: Browser mockup */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
          >
            {/* Browser frame */}
            <div
              className="rounded-2xl overflow-hidden relative z-10"
              style={{
                border: '1px solid rgba(37,99,235,0.25)',
                boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 40px 80px rgba(0,0,0,0.7), 0 0 60px rgba(37,99,235,0.12)',
              }}
            >
              {/* Browser chrome */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ backgroundColor: '#0C0C1A', borderBottom: '1px solid #1C1C35' }}
              >
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div
                  className="flex-1 rounded-md py-1.5 px-3 text-xs text-center max-w-xs mx-auto"
                  style={{ backgroundColor: '#0F0F1F', color: '#475569' }}
                >
                  ✦&nbsp; mybrand.pageon.io
                </div>
              </div>

              {/* Page preview */}
              <div style={{ backgroundColor: '#0A0A18' }}>
                <div className="px-7 py-8" style={{ borderBottom: '1px solid #1C1C35' }}>
                  <div className="text-xs font-bold mb-2.5 tracking-widest" style={{ color: '#3B82F6' }}>
                    ✦ PREMIUM BRAND
                  </div>
                  <div className="text-2xl font-extrabold text-white mb-2">Luna Beauty Studio</div>
                  <div className="text-sm mb-5" style={{ color: '#64748B' }}>
                    당신의 아름다움을 완성하는 공간
                  </div>
                  <div
                    className="inline-block text-white text-xs font-bold px-5 py-2.5 rounded-lg"
                    style={{
                      background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                      boxShadow: '0 0 20px rgba(37,99,235,0.5)',
                    }}
                  >
                    예약하기
                  </div>
                </div>

                <div className="grid grid-cols-3" style={{ borderBottom: '1px solid #1C1C35' }}>
                  {['헤어', '피부', '네일'].map((item, i) => (
                    <div
                      key={item}
                      className="px-4 py-3.5 text-center text-xs font-medium"
                      style={{
                        color: '#64748B',
                        borderRight: i < 2 ? '1px solid #1C1C35' : 'none',
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="px-7 py-5 space-y-2.5">
                  {[1, 0.68, 0.48].map((w, i) => (
                    <div
                      key={i}
                      className="h-1.5 rounded-full"
                      style={{ width: `${w * 100}%`, backgroundColor: '#1C1C35' }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Glow under mockup */}
            <div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.3) 0%, transparent 70%)' }}
            />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <span className="text-xs" style={{ color: '#1E3A8A' }}>스크롤</span>
          <motion.div
            className="w-px h-8"
            style={{ backgroundColor: '#1E3A8A' }}
            animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
}
