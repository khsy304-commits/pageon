import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyPageOn from '@/components/WhyPageOn';
import Problem from '@/components/Problem';
import Showcase from '@/components/Showcase';
import Process from '@/components/Process';
import Strengths from '@/components/Strengths';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyPageOn />
      <Problem />
      <Showcase />
      <Process />
      <Strengths />
      <CTA />
      <Footer />
    </main>
  );
}
