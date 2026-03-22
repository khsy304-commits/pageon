import Logo from '@/components/Logo';

const links = {
  서비스: [
    { label: '서비스 소개', href: '#why' },
    { label: '포트폴리오', href: '#showcase' },
    { label: '제작 과정', href: '#process' },
    { label: 'PageOn 강점', href: '#strengths' },
  ],
  회사: [
    { label: '무료 상담', href: '#' },
    { label: '개인정보처리방침', href: '#' },
    { label: '이용약관', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#050508', borderTop: '1px solid #1C1C35' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2">
            <div className="mb-4">
              <Logo textSize="text-xl" iconSize={20} variant="dark" />
            </div>
            <p className="text-sm leading-relaxed max-w-xs mb-4" style={{ color: '#475569' }}>
              고객이 찾아오는 프리미엄 랜딩페이지.
              <br />
              PageOn이 브랜드의 첫인상을 완성합니다.
            </p>
            <p className="text-sm italic" style={{ color: '#1E3A8A' }}>
              &ldquo;페이지 하나로 브랜드를 바꿉니다.&rdquo;
            </p>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: '#334155' }}
              >
                {title}
              </h4>
              <ul className="space-y-3">
                {items.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors hover:text-white"
                      style={{ color: '#475569' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6"
          style={{ borderTop: '1px solid #1C1C35' }}
        >
          <p className="text-xs" style={{ color: '#334155' }}>
            © 2025 PageOn. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: '#1E3A8A' }}>
            페이지 하나로 브랜드를 바꿉니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
