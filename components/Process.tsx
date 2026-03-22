'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    icon: '💬',
    title: '무료 상담',
    desc: '브랜드, 타겟 고객, 목표를 파악합니다. 30분 상담으로 방향이 잡힙니다.',
  },
  {
    num: '02',
    icon: '🎯',
    title: '방향 설정',
    desc: '구조, 디자인 컨셉, 카피 방향을 함께 결정합니다.',
  },
  {
    num: '03',
    icon: '⚡',
    title: '제작',
    desc: '세련된 랜딩페이지를 빠르게 구현합니다. 평균 3-5일 완성.',
  },
  {
    num: '04',
    icon: '🔄',
    title: '수정',
    desc: '피드백을 반영해 완성도를 높입니다. 2회 무료 수정 포함.',
  },
  {
    num: '05',
    icon: '🚀',
    title: '납품',
    desc: '즉시 운영 가능한 형태로 전달. 도메인 연결까지 도와드립니다.',
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-28"
      style={{ backgroundColor: '#07070E' }}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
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
            제작 과정
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            이렇게 진행됩니다
          </h2>
          <p style={{ color: '#64748B' }}>
            상담부터 납품까지, 투명하고 빠른 프로세스
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connector line */}
          <div
            className="absolute left-6 top-6 bottom-6 w-px hidden sm:block"
            style={{ background: 'linear-gradient(180deg, transparent, #1C1C35 10%, #1C1C35 90%, transparent)' }}
          />

          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="flex items-start gap-5 rounded-2xl p-5 sm:p-6 card-glow"
                style={{
                  backgroundColor: '#0F0F1F',
                  border: '1px solid #1C1C35',
                }}
              >
                {/* Number circle */}
                <div
                  className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-lg font-black"
                  style={{
                    backgroundColor: '#07070E',
                    border: '1px solid #1C1C35',
                    color: '#2563EB',
                  }}
                >
                  {step.num}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span>{step.icon}</span>
                    <h3 className="font-bold text-white text-base">{step.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{step.desc}</p>
                </div>

                {/* Step indicator */}
                <div
                  className="hidden sm:block text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
                  style={{ backgroundColor: 'rgba(37,99,235,0.1)', color: '#60A5FA' }}
                >
                  STEP {index + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold transition-all btn-glow">
            지금 무료 상담 시작하기
          </button>
          <p className="text-xs mt-3" style={{ color: '#334155' }}>응답까지 24시간 이내</p>
        </motion.div>
      </div>
    </section>
  );
}
