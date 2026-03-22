'use client';

import { motion } from 'framer-motion';

const pillars = [
  {
    icon: '✦',
    title: '압도적인 첫인상',
    description:
      '고객이 페이지를 보는 순간, 신뢰가 생깁니다. 단순히 예쁜 디자인이 아닌, 브랜드의 가치를 전달하는 비주얼을 만듭니다.',
    accent: '#3B82F6',
  },
  {
    icon: '⬡',
    title: '전환 중심 설계',
    description:
      '방문자를 고객으로 바꾸는 구조. 어디에 CTA를 배치하고, 어떤 카피가 문의를 만드는지 — PageOn은 전환율로 말합니다.',
    accent: '#6366F1',
  },
  {
    icon: '◈',
    title: '빠르고 정확한 제작',
    description:
      '기다림 없이 결과를 경험하세요. 평균 3-5일 안에 실전 운영 가능한 랜딩페이지를 납품합니다.',
    accent: '#8B5CF6',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function WhyPageOn() {
  return (
    <section
      id="why"
      className="py-28"
      style={{ backgroundColor: '#0C0C1A' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-medium border"
            style={{
              borderColor: 'rgba(99,102,241,0.35)',
              backgroundColor: 'rgba(99,102,241,0.08)',
              color: '#A5B4FC',
            }}
          >
            Why PageOn
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight">
            이건 다른 이유가 있습니다
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#64748B' }}>
            흔한 홈페이지 제작 서비스와 PageOn은 출발점이 다릅니다.
          </p>
        </motion.div>

        {/* Pillars */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={item}
              className="relative rounded-2xl p-7 card-glow group"
              style={{
                backgroundColor: '#0F0F1F',
                border: '1px solid #1C1C35',
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-8 right-8 h-px rounded-full opacity-60"
                style={{ background: `linear-gradient(90deg, transparent, ${pillar.accent}, transparent)` }}
              />
              <div
                className="text-2xl font-extrabold mb-5 mt-2"
                style={{ color: pillar.accent }}
              >
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{pillar.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider quote */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-xl sm:text-2xl font-light italic" style={{ color: '#334155' }}>
            &ldquo;디자인이 아니라 결과를 만듭니다.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
