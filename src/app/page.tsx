'use client';

import { useEffect } from 'react';
import Navigation from '@/components/Navigation/Navigation';
import Hero from '@/components/Hero/Hero';
import About from '@/components/About/About';
import Techniques from '@/components/Techniques/Techniques';
import Videos from '@/components/Videos/Videos';
import Podcast from '@/components/Podcast/Podcast';
import Contact from '@/components/Contact/Contact';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  // Smooth scroll for anchor links
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Smooth scroll for anchor links
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e: MouseEvent) => {
          e.preventDefault();
          const targetId = anchor.getAttribute('href');
          if (!targetId || targetId === '#') return;
          
          const targetElement = document.querySelector(targetId) as HTMLElement;
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80, // Adjust for fixed header
              behavior: 'smooth' as ScrollBehavior
            });
            
            // Close mobile menu if open
            const mobileMenu = document.querySelector('.mobile-menu');
            if (mobileMenu && mobileMenu.classList.contains('block')) {
              const mobileMenuButton = document.querySelector('[aria-expanded="true"]');
              if (mobileMenuButton) {
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenu.classList.remove('block');
                mobileMenu.classList.add('hidden');
              }
            }
          }
        });
      });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Techniques />
        <Videos />
        <Podcast />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}
