'use client';

import { motion } from 'framer-motion';

const strengths = [
  {
    icon: '⚡',
    title: '빠른 제작',
    desc: '평균 3-5일 완성. 기다림 없이 결과를 받아보세요.',
    accent: '#F59E0B',
  },
  {
    icon: '✦',
    title: '프리미엄 디자인',
    desc: '차별화된 브랜드 감성으로 경쟁자와 즉시 구분됩니다.',
    accent: '#3B82F6',
  },
  {
    icon: '📈',
    title: '전환 최적화',
    desc: '문의율을 높이는 구조와 카피로 설계합니다.',
    accent: '#10B981',
  },
  {
    icon: '📱',
    title: '모바일 완성',
    desc: '모든 기기에서 고급스럽게. 모바일 방문자도 놓치지 않습니다.',
    accent: '#6366F1',
  },
  {
    icon: '✍️',
    title: '카피라이팅 포함',
    desc: '설득력 있는 문장까지. 글쓰기 걱정은 접어두세요.',
    accent: '#EC4899',
  },
  {
    icon: '🛠️',
    title: '쉬운 수정',
    desc: '납품 후 직접 편집 가능. 의존 없이 운영하세요.',
    accent: '#14B8A6',
  },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Strengths() {
  return (
    <section
      id="strengths"
      className="py-28"
      style={{ backgroundColor: '#0C0C1A' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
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
            PageOn의 강점
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            PageOn을 선택하는 이유
          </h2>
          <p style={{ color: '#64748B' }}>
            단순 제작이 아닌, 브랜드를 켜는 경험
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {strengths.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="relative rounded-2xl p-6 card-glow group"
              style={{
                backgroundColor: '#0F0F1F',
                border: '1px solid #1C1C35',
              }}
            >
              {/* Accent dot top-right */}
              <div
                className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full opacity-60"
                style={{ backgroundColor: s.accent }}
              />
              <div
                className="text-3xl mb-4"
                style={{ filter: `drop-shadow(0 0 8px ${s.accent}66)` }}
              >
                {s.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
