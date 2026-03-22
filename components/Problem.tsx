'use client';

import { motion } from 'framer-motion';

const problems = [
  { q: '방문자는 있는데 왜 문의가 없을까?', icon: '🤔' },
  { q: '경쟁사 페이지가 더 전문적으로 보인다', icon: '😔' },
  { q: '직접 만든 페이지가 오히려 신뢰를 깎는다', icon: '😰' },
];

const solutions = [
  { title: '전환율 높은 구조 설계', desc: '방문자가 자연스럽게 문의 버튼으로 향하는 흐름' },
  { title: '브랜드를 돋보이게 하는 디자인', desc: '경쟁자와 명확하게 차별화되는 프리미엄 비주얼' },
  { title: '신뢰를 만드는 카피라이팅', desc: '고객의 언어로 작성된 설득력 있는 문장' },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function Problem() {
  return (
    <section className="py-28" style={{ backgroundColor: '#07070E' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Problems */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-medium border"
                style={{
                  borderColor: 'rgba(239,68,68,0.3)',
                  backgroundColor: 'rgba(239,68,68,0.06)',
                  color: '#FCA5A5',
                }}
              >
                이런 고민, 해보셨나요?
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 leading-tight">
                왜 온라인에서
                <br />
                약해 보일까요?
              </h2>
              <p className="mb-10" style={{ color: '#475569' }}>
                문제는 페이지가 없는 게 아닙니다.
                <br />
                올바른 페이지가 없는 겁니다.
              </p>
            </motion.div>

            <motion.div
              className="space-y-4"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {problems.map((p) => (
                <motion.div
                  key={p.q}
                  variants={item}
                  className="flex items-center gap-4 rounded-xl px-5 py-4"
                  style={{
                    backgroundColor: '#0F0F1F',
                    border: '1px solid rgba(239,68,68,0.15)',
                  }}
                >
                  <span className="text-2xl flex-shrink-0">{p.icon}</span>
                  <p className="text-sm font-medium" style={{ color: '#94A3B8' }}>{p.q}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Solutions */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div
                className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 text-sm font-medium border"
                style={{
                  borderColor: 'rgba(37,99,235,0.4)',
                  backgroundColor: 'rgba(37,99,235,0.08)',
                  color: '#93C5FD',
                }}
              >
                PageOn의 해답
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 leading-tight">
                고객이 먼저
                <br />
                연락하게 됩니다
              </h2>
              <p className="mb-10" style={{ color: '#475569' }}>
                보는 순간 신뢰가 생기는 페이지.
                <br />
                그게 PageOn이 만드는 결과입니다.
              </p>
            </motion.div>

            <motion.div
              className="space-y-4"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {solutions.map((s, i) => (
                <motion.div
                  key={s.title}
                  variants={item}
                  className="flex items-start gap-4 rounded-xl px-5 py-5 card-glow"
                  style={{
                    backgroundColor: '#0F0F1F',
                    border: '1px solid #1C1C35',
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 text-sm font-bold"
                    style={{ backgroundColor: 'rgba(37,99,235,0.15)', color: '#60A5FA' }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">{s.title}</h3>
                    <p className="text-sm" style={{ color: '#64748B' }}>{s.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
