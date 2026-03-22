'use client';

import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="py-28 relative overflow-hidden" style={{ backgroundColor: '#07070E' }}>
      {/* Glow orb */}
      <div
        className="animate-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(37,99,235,0.14) 0%, transparent 65%)' }}
      />

      <div className="relative max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 text-sm font-medium border"
            style={{
              borderColor: 'rgba(37,99,235,0.4)',
              backgroundColor: 'rgba(37,99,235,0.08)',
              color: '#93C5FD',
            }}
          >
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
            지금 시작하면 빠릅니다
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
            지금 첫 걸음을
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #60A5FA, #2563EB)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              시작하세요
            </span>
          </h2>

          <p className="text-lg mb-10 max-w-lg mx-auto leading-relaxed" style={{ color: '#64748B' }}>
            무료 상담으로 내 브랜드에 맞는 방향을 찾아드립니다.
            <br />
            부담 없이 연락하세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-xl text-base font-bold transition-all btn-glow active:scale-95">
              무료 상담 신청하기
            </button>
            <button
              className="border text-slate-300 hover:text-white hover:border-blue-500 px-10 py-4 rounded-xl text-base font-semibold transition-all"
              style={{ borderColor: '#1C1C35' }}
            >
              포트폴리오 보기
            </button>
          </div>

          <p className="text-xs mt-5" style={{ color: '#334155' }}>
            응답까지 24시간 이내 · 부담 없는 상담 · 비용 안내 포함
          </p>

          <div
            className="flex flex-col sm:flex-row justify-center items-center gap-8 mt-12 pt-8"
            style={{ borderTop: '1px solid #1C1C35' }}
          >
            {[
              { value: '3일', label: '평균 완성 속도' },
              { value: '100+', label: '누적 제작 페이지' },
              { value: '24h', label: '상담 응답 시간' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                <div className="text-xs mt-0.5" style={{ color: '#475569' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
