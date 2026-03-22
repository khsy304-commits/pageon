'use client';

import { useState, useEffect } from 'react';
import Logo from '@/components/Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#1C1C35] bg-[#07070E]/90 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#" className="hover:opacity-75 transition-opacity">
            <Logo textSize="text-xl" iconSize={20} variant="dark" />
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: '서비스 소개', href: '#why' },
              { label: '포트폴리오', href: '#showcase' },
              { label: '제작 과정', href: '#process' },
              { label: '강점', href: '#strengths' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 hover:text-white transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all btn-glow">
              무료 상담 신청
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="메뉴"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          className="md:hidden border-t border-[#1C1C35] px-5 py-5 flex flex-col gap-4"
          style={{ backgroundColor: '#07070E' }}
        >
          {[
            { label: '서비스 소개', href: '#why' },
            { label: '포트폴리오', href: '#showcase' },
            { label: '제작 과정', href: '#process' },
            { label: '강점', href: '#strengths' },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-slate-300 text-sm font-medium py-1"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#1C1C35] flex flex-col gap-2">
            <button className="w-full text-slate-400 hover:text-white py-2 text-sm font-medium transition-colors">
              로그인
            </button>
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl text-sm font-semibold transition-all btn-glow">
              무료 상담 신청
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
