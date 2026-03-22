'use client';

import { motion } from 'framer-motion';

const mockups = [
  {
    url: 'luna-beauty.pageon.io',
    category: '뷰티 살롱',
    name: 'Luna Beauty',
    tagline: '당신의 아름다움을 완성하는 공간',
    cta: '예약하기',
    accent: '#EC4899',
    bg: 'rgba(236,72,153,0.06)',
    border: 'rgba(236,72,153,0.2)',
    tags: ['헤어', '피부', '네일'],
  },
  {
    url: 'ironbody.pageon.io',
    category: '피트니스 센터',
    name: 'IronBody Gym',
    tagline: '한계를 넘는 사람들의 공간',
    cta: '등록하기',
    accent: '#10B981',
    bg: 'rgba(16,185,129,0.06)',
    border: 'rgba(16,185,129,0.2)',
    tags: ['PT', '스피닝', '요가'],
  },
  {
    url: 'brew-co.pageon.io',
    category: '카페 브랜드',
    name: 'Brew & Co.',
    tagline: '도심 속 작은 여유, 한 잔의 커피로',
    cta: '메뉴 보기',
    accent: '#F59E0B',
    bg: 'rgba(245,158,11,0.06)',
    border: 'rgba(245,158,11,0.2)',
    tags: ['에스프레소', '브런치', '디저트'],
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Showcase() {
  return (
    <section
      id="showcase"
      className="py-28"
      style={{ backgroundColor: '#0C0C1A' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-medium border"
            style={{
              borderColor: 'rgba(37,99,235,0.35)',
              backgroundColor: 'rgba(37,99,235,0.07)',
              color: '#93C5FD',
            }}
          >
            포트폴리오
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            결과물이 모든 것을 말합니다
          </h2>
          <p style={{ color: '#64748B' }}>업종별로 최적화된 전환 중심 랜딩페이지</p>
        </motion.div>

        {/* Mockup cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {mockups.map((m) => (
            <motion.div
              key={m.name}
              variants={item}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="rounded-2xl overflow-hidden cursor-pointer group"
              style={{ border: `1px solid ${m.border}` }}
            >
              {/* Browser bar */}
              <div
                className="flex items-center gap-2 px-4 py-3"
                style={{ backgroundColor: '#0C0C1A', borderBottom: `1px solid ${m.border}` }}
              >
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="ml-2 text-xs" style={{ color: '#334155' }}>{m.url}</div>
              </div>

              {/* Page content */}
              <div className="p-6" style={{ backgroundColor: '#0A0A18', background: `linear-gradient(180deg, ${m.bg} 0%, #0A0A18 60%)` }}>
                <div className="text-xs font-bold uppercase tracking-widest mb-2.5" style={{ color: m.accent }}>
                  {m.category}
                </div>
                <div className="text-xl font-extrabold text-white mb-1.5">{m.name}</div>
                <div className="text-sm mb-5" style={{ color: '#64748B' }}>{m.tagline}</div>
                <div
                  className="inline-block text-white text-xs font-bold px-4 py-2.5 rounded-lg mb-5 transition-all group-hover:opacity-90"
                  style={{ backgroundColor: m.accent, boxShadow: `0 0 16px ${m.accent}55` }}
                >
                  {m.cta}
                </div>

                {/* Tag pills */}
                <div className="flex gap-2 flex-wrap">
                  {m.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: '#1C1C35', color: '#64748B' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Mock content bars */}
                <div className="mt-5 space-y-2">
                  {[1, 0.65, 0.45].map((w, i) => (
                    <div
                      key={i}
                      className="h-1.5 rounded-full"
                      style={{ width: `${w * 100}%`, backgroundColor: '#1C1C35' }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          className="text-center mt-10 text-sm"
          style={{ color: '#334155' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          더 많은 포트폴리오는 상담 시 확인하실 수 있습니다
        </motion.p>
      </div>
    </section>
  );
}
