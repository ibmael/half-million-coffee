import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/** Scroll choreography, kept slow and soft. With reduced motion none of it runs and the page is complete as is. */
export function useMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const $ = gsap.utils.selector(root.current!);
      const lenis = new Lenis({ lerp: 0.1, anchors: true });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      gsap.defaults({ ease: 'expo.out' });

      // Arrival: the frame's two halves close, then the words settle.
      gsap.timeline()
        .from('.hero-frame .half-a', { yPercent: -101, duration: 1.7, ease: 'expo.inOut', clearProps: 'all' }, 0)
        .from('.hero-frame .half-b', { yPercent: 101, duration: 1.7, ease: 'expo.inOut', clearProps: 'all' }, 0)
        .from('.hero h1 .line > span', { yPercent: 130, duration: 1.4, stagger: 0.12, clearProps: 'all' }, 0.7)
        .from('.hero-text > p, .hero-actions, .picks, .stamp', { autoAlpha: 0, duration: 1.2, stagger: 0.1, clearProps: 'all' }, 1.1);
      gsap.to('.hero-frame', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      // Headings rise by line, then the accent brushes under the marked one.
      $('h2').filter((h) => !h.closest('.meet')).forEach((h) => {
        const q = gsap.utils.selector(h);
        gsap.timeline({ scrollTrigger: { trigger: h, start: 'top 82%' } })
          .from(q('.line > span'), { yPercent: 130, duration: 1.3, stagger: 0.12 })
          .fromTo(q('mark'), { '--sweep': 0 }, { '--sweep': 1, duration: 1.1, ease: 'power3.inOut' }, 0.55);
      });

      $('[data-count]').forEach((el) => {
        const value = { n: Number(el.dataset.from ?? 0) };
        gsap.to(value, {
          n: Number(el.dataset.count), duration: 1.8, ease: 'power3.out',
          onUpdate: () => { el.textContent = String(Math.round(value.n)); },
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      // The five places open like shutters, alternating from above and below.
      gsap.from('.place', {
        clipPath: (i: number) => (i % 2 ? 'inset(100% 0% 0% 0% round 10px)' : 'inset(0% 0% 100% 0% round 10px)'),
        duration: 1.5, stagger: 0.09, ease: 'expo.inOut', clearProps: 'clipPath',
        scrollTrigger: { trigger: '.places-row', start: 'top 78%' },
      });

      gsap.from('.branches li i', { scaleX: 0, duration: 1.4, stagger: 0.08, scrollTrigger: { trigger: '.branches ul', start: 'top 82%' } });
      gsap.fromTo('.branches-photo img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.branches-photo', start: 'top bottom', end: 'bottom top', scrub: true } });

      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.app', start: 'top bottom', end: 'center center', scrub: 1 } })
        .from('.app-phones i', { scale: 0.4 }, 0)
        .from('.app-phones img:nth-of-type(1)', { yPercent: 40, rotate: 5 }, 0)
        .from('.app-phones img:nth-of-type(2)', { yPercent: 75, rotate: -14 }, 0);

      // Finale: the cup's halves and the sentence's halves come together while the stage holds.
      gsap.timeline({
        defaults: { ease: 'power2.inOut', duration: 1 },
        scrollTrigger: { trigger: '.meet', start: 'top top', end: () => `+=${innerHeight * 1.1}`, pin: '.meet-stage', scrub: 0.8, invalidateOnRefresh: true },
      })
        .from('.meet .half-a', { yPercent: -62 }, 0)
        .from('.meet .half-b', { yPercent: 62 }, 0)
        .from('.meet h2 span:first-child', { xPercent: 26, opacity: 0.25 }, 0)
        .from('.meet h2 span:last-child', { xPercent: -26, opacity: 0.25 }, 0)
        .from('.meet .button', { autoAlpha: 0, y: 16, duration: 0.3 }, 0.95)
        .to({}, { duration: 0.25 });

      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(refresh);
      addEventListener('load', refresh);
      return () => {
        removeEventListener('load', refresh);
        gsap.ticker.remove(tick);
        lenis.destroy();
        $('[data-count]').forEach((el) => { el.textContent = el.dataset.count!; });
      };
    });
    return () => media.revert();
  }, [root]);
}
