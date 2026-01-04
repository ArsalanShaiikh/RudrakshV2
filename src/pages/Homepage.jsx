import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const HomePage = ({ onExplore }) => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const cursorTrailRef = useRef([]);
  const logoRef = useRef(null);
  const heroTextRef = useRef(null);
  const heroSubRef = useRef(null);
  const taglineRef = useRef(null);
  const buttonRef = useRef(null);
  const buttonGlowRef = useRef(null);
  const buttonRippleRef = useRef(null);
  const cardRef = useRef(null);
  const cardGlowRef = useRef(null);
  const cardBorderRef = useRef(null);
  const orbsRef = useRef([]);
  const particlesRef = useRef([]);
  const geometricRef = useRef([]);
  const floatingShapesRef = useRef([]);
  const loadingRef = useRef(null);
  const loadingTextRef = useRef(null);
  const loadingProgressRef = useRef(null);
  const ambientLightRef = useRef(null);
  const borderLinesRef = useRef([]);
  const glowOrbRef = useRef(null);
  const soundControlsRef = useRef(null);
  const auraBurstRef = useRef(null);
  const magneticFieldRef = useRef(null);

  const [isMuted, setIsMuted] = useState(false);
  const [loadingPercent, setLoadingPercent] = useState(0);

  const colors = {
    bg: '#927867',
    bgLight: '#a08879',
    bgDark: '#7d6658',
    bgDeep: '#6b5848',
    textPrimary: '#f5f0eb',
    textSecondary: '#e8e0d8',
    textMuted: '#d4cac0',
    textAccent: '#ffffff',
    gold: '#d4a574',
    goldLight: '#e8c9a0',
    rose: '#c4a092',
    cardBg: 'rgba(125, 102, 88, 0.6)',
    cardBorder: 'rgba(245, 240, 235, 0.2)',
    glowPrimary: 'rgba(245, 240, 235, 0.3)',
    glowSecondary: 'rgba(212, 165, 116, 0.25)',
    glowTertiary: 'rgba(255, 255, 255, 0.15)',
  };

  useEffect(() => {
    const trail = [];
    for (let i = 0; i < 5; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = 'position:fixed;width:'+(6-i)+'px;height:'+(6-i)+'px;background:'+colors.textPrimary+';border-radius:50%;pointer-events:none;z-index:9998;opacity:'+(0.4-i*0.07)+';will-change:transform;transform:translate(-50%,-50%);';
      document.body.appendChild(dot);
      trail.push(dot);
    }
    cursorTrailRef.current = trail;
    return () => trail.forEach(dot => dot.remove());
  }, []);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;
    const trailPositions = cursorTrailRef.current.map(() => ({ x: 0, y: 0 }));
    let animationId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorX - 24}px, ${cursorY - 24}px)`;
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate(${dotX - 6}px, ${dotY - 6}px)`;
      }

      trailPositions.forEach((pos, i) => {
        const target = i === 0 ? { x: mouseX, y: mouseY } : trailPositions[i-1];
        pos.x += (target.x - pos.x) * (0.35 - i * 0.05);
        pos.y += (target.y - pos.y) * (0.35 - i * 0.05);
        if (cursorTrailRef.current[i]) {
          cursorTrailRef.current[i].style.transform = `translate(${pos.x - 3}px, ${pos.y - 3}px)`;
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const loadingTl = gsap.timeline({ onComplete: () => startRevealAnimation() });
      gsap.to({}, { duration: 2, onUpdate: function() { setLoadingPercent(Math.round(this.progress() * 100)); }});
      loadingTl
        .to(loadingTextRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
        .to(loadingProgressRef.current, { scaleX: 1, duration: 2, ease: 'power2.inOut' }, 0.2)
        .to(loadingTextRef.current, { opacity: 0, y: -30, duration: 0.4 }, 2)
        .to(loadingRef.current, { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)', duration: 1, ease: 'power4.inOut' }, 2.2);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const startRevealAnimation = () => {
    const masterTl = gsap.timeline();
    masterTl.fromTo(auraBurstRef.current, { scale: 0, opacity: 0.8 }, { scale: 3, opacity: 0, duration: 1.5, ease: 'power2.out' }, 0);
    masterTl.to(borderLinesRef.current, { scaleX: 1, duration: 1.2, stagger: 0.1, ease: 'power3.inOut' }, 0);
    masterTl.fromTo(logoRef.current, { opacity: 0, x: -80, rotateY: -90 }, { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power3.out' }, 0.2);
    masterTl.fromTo(soundControlsRef.current, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 0.5);
    masterTl.fromTo(cardRef.current, { opacity: 0, scale: 0.7, y: 100, rotateX: 15 }, { opacity: 1, scale: 1, y: 0, rotateX: 0, duration: 1.4, ease: 'power3.out' }, 0.4);
    masterTl.to(cardBorderRef.current, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut' }, 0.8);
    masterTl.fromTo(heroTextRef.current, { opacity: 0, y: 50, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }, 0.8);
    masterTl.fromTo(heroSubRef.current, { opacity: 0, y: 50, letterSpacing: '0.8em' }, { opacity: 1, y: 0, letterSpacing: '0.4em', duration: 1, ease: 'power3.out' }, 1.2);
    masterTl.fromTo(taglineRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 1.4);
    masterTl.fromTo(buttonRef.current, { opacity: 0, scale: 0.5, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.7)' }, 1.6);
    masterTl.fromTo(buttonGlowRef.current, { opacity: 0, scale: 0.5 }, { opacity: 0.6, scale: 1, duration: 0.6 }, 1.8);
    masterTl.to(glowOrbRef.current, { opacity: 0.4, scale: 1, duration: 2, ease: 'power2.out' }, 0.5);
    masterTl.fromTo(orbsRef.current, { opacity: 0, scale: 0 }, { opacity: 0.3, scale: 1, duration: 1.2, stagger: 0.15, ease: 'elastic.out(1, 0.5)' }, 0.6);
    masterTl.fromTo(geometricRef.current, { opacity: 0, rotation: -180, scale: 0 }, { opacity: 0.15, rotation: 0, scale: 1, duration: 1.5, stagger: 0.2, ease: 'power3.out' }, 0.5);
    masterTl.fromTo(floatingShapesRef.current, { opacity: 0, y: 50 }, { opacity: 0.2, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }, 0.8);
    masterTl.fromTo(particlesRef.current, { opacity: 0 }, { opacity: 0.5, duration: 1.5, stagger: 0.03 }, 1);
    startContinuousAnimations();
  };

  const startContinuousAnimations = () => {
    gsap.to(buttonGlowRef.current, { scale: 1.5, opacity: 0.3, duration: 2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(buttonRippleRef.current, { scale: 2.5, opacity: 0, duration: 2, repeat: -1, ease: 'power2.out' });
    gsap.to(glowOrbRef.current, { scale: 1.2, opacity: 0.3, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    orbsRef.current.forEach((orb, i) => { if (orb) gsap.to(orb, { y: '+='+(20+i*10), rotation: 360, duration: 12+i*3, yoyo: true, repeat: -1, ease: 'sine.inOut' }); });
    geometricRef.current.forEach((geo, i) => { if (geo) gsap.to(geo, { rotation: i%2===0?360:-360, duration: 60+i*15, repeat: -1, ease: 'none' }); });
    floatingShapesRef.current.forEach((shape, i) => { if (shape) gsap.to(shape, { y: '+='+(10+i*3), duration: 6+i, yoyo: true, repeat: -1, ease: 'sine.inOut' }); });
    particlesRef.current.forEach((particle) => { if (particle) { gsap.set(particle, { x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight }); gsap.to(particle, { y: '-='+(80+Math.random()*100), duration: 15+Math.random()*10, repeat: -1, ease: 'none', onRepeat: () => { gsap.set(particle, { y: window.innerHeight+50, x: Math.random()*window.innerWidth }); }}); gsap.to(particle, { opacity: Math.random()*0.4+0.1, duration: 3+Math.random()*2, yoyo: true, repeat: -1, ease: 'sine.inOut' }); }});
    gsap.to(cardBorderRef.current, { filter: 'drop-shadow(0 0 8px '+colors.glowPrimary+')', duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  };

  const handleCardEnter = () => {
    gsap.to(cardGlowRef.current, { opacity: 1, scale: 1.1, duration: 0.5, ease: 'power2.out' });
    gsap.to(cardRef.current, { boxShadow: '0 40px 100px rgba(0,0,0,0.2), 0 0 60px rgba(245,240,235,0.1)', duration: 0.5 });
  };

  const handleCardLeave = () => {
    gsap.to(cardGlowRef.current, { opacity: 0, scale: 1, duration: 0.5, ease: 'power2.out' });
    gsap.to(cardRef.current, { boxShadow: '0 25px 70px rgba(0,0,0,0.15), 0 0 40px rgba(245,240,235,0.05)', duration: 0.5 });
  };

  const handleButtonEnter = () => {
    gsap.to(buttonRef.current, { scale: 1.1, y: -8, duration: 0.3, ease: 'power2.out' });
    gsap.to(buttonGlowRef.current, { scale: 2.5, opacity: 0.8, duration: 0.3 });
  };

  const handleButtonLeave = () => {
    gsap.to(buttonRef.current, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    gsap.to(buttonGlowRef.current, { scale: 1, opacity: 0.6, duration: 0.3 });
  };

  const handleButtonClick = () => {
    const exitTl = gsap.timeline({ onComplete: () => onExplore && onExplore() });
    exitTl.to(buttonRef.current, { scale: 1.3, duration: 0.2, ease: 'power2.in' })
      .to(auraBurstRef.current, { scale: 5, opacity: 0.8, duration: 0.5, ease: 'power2.out' }, 0)
      .to(containerRef.current, { scale: 1.1, filter: 'blur(10px)', opacity: 0, duration: 0.6, ease: 'power3.in' }, 0.2);
  };

  const addToOrbs = (el) => { if (el && !orbsRef.current.includes(el)) orbsRef.current.push(el); };
  const addToParticles = (el) => { if (el && !particlesRef.current.includes(el)) particlesRef.current.push(el); };
  const addToGeometric = (el) => { if (el && !geometricRef.current.includes(el)) geometricRef.current.push(el); };
  const addToFloatingShapes = (el) => { if (el && !floatingShapesRef.current.includes(el)) floatingShapesRef.current.push(el); };
  const addToBorderLines = (el) => { if (el && !borderLinesRef.current.includes(el)) borderLinesRef.current.push(el); };

  const cssStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Marcellus&display=swap');
    .card-shine { background: linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 55%, transparent 70%); background-size: 300% 300%; animation: cardShine 6s ease-in-out infinite; }
    @keyframes cardShine { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
    .mandala-pattern { background-image: url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23f5f0eb' stroke-width='0.5' opacity='0.08'%3E%3Ccircle cx='100' cy='100' r='40'/%3E%3Ccircle cx='100' cy='100' r='60'/%3E%3Ccircle cx='100' cy='100' r='80'/%3E%3Cpath d='M100 20 Q120 100 100 180 Q80 100 100 20'/%3E%3Cpath d='M20 100 Q100 80 180 100 Q100 120 20 100'/%3E%3C/g%3E%3C/svg%3E"); background-size: 200px 200px; }
    .arch-pattern { background-image: url("data:image/svg+xml,%3Csvg width='100' height='150' viewBox='0 0 100 150' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 Q0 50 0 100 L0 150 L100 150 L100 100 Q100 50 50 0Z' fill='none' stroke='%23f5f0eb' stroke-width='1' opacity='0.05'/%3E%3C/svg%3E"); background-size: 100px 150px; }
    .pulse-ring { animation: pulseRing 2s ease-out infinite; }
    @keyframes pulseRing { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(2); opacity: 0; } }
    .animated-border { stroke-dasharray: 1000; stroke-dashoffset: 1000; }
  `;

  return (
    <div ref={containerRef} className="min-h-screen relative overflow-hidden" style={{ background: colors.bg, cursor: 'none' }}>
      <style>{cssStyles}</style>
      <div ref={cursorRef} className="fixed w-12 h-12 rounded-full" style={{ zIndex: 9999, border: '2px solid '+colors.textPrimary, pointerEvents: 'none', boxShadow: '0 0 20px '+colors.glowPrimary, willChange: 'transform', top: 0, left: 0 }} />
      <div ref={cursorDotRef} className="fixed w-3 h-3 rounded-full" style={{ zIndex: 9999, pointerEvents: 'none', backgroundColor: colors.textPrimary, boxShadow: '0 0 10px '+colors.textPrimary, willChange: 'transform', top: 0, left: 0 }} />
      
      <div ref={loadingRef} className="fixed inset-0 flex flex-col items-center justify-center" style={{ zIndex: 100, background: colors.bg, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}>
        <div className="relative">
          <div className="absolute -inset-20 opacity-20">
            <svg viewBox="0 0 200 200" className="w-full h-full animate-spin" style={{ animationDuration: '20s' }}>
              <circle cx="100" cy="100" r="80" fill="none" stroke={colors.textPrimary} strokeWidth="0.5"/>
              <circle cx="100" cy="100" r="60" fill="none" stroke={colors.textPrimary} strokeWidth="0.5"/>
              <circle cx="100" cy="100" r="40" fill="none" stroke={colors.textPrimary} strokeWidth="0.5"/>
              <path d="M100 20 L100 180 M20 100 L180 100" stroke={colors.textPrimary} strokeWidth="0.5"/>
            </svg>
          </div>
          <div ref={loadingTextRef} className="text-3xl md:text-5xl font-light tracking-[0.6em] uppercase mb-8 relative" style={{ fontFamily: "'Cinzel', serif", color: colors.textPrimary, opacity: 0, transform: 'translateY(20px)' }}>Rudraksh</div>
          <div className="relative w-64 h-1 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(245, 240, 235, 0.2)' }}>
            <div ref={loadingProgressRef} className="absolute inset-y-0 left-0 w-full rounded-full origin-left" style={{ transform: 'scaleX(0)', background: 'linear-gradient(90deg, '+colors.textSecondary+', '+colors.textPrimary+', '+colors.textAccent+', '+colors.textPrimary+')', boxShadow: '0 0 20px '+colors.textPrimary }} />
          </div>
          <div className="text-center mt-4 text-sm tracking-[0.3em]" style={{ color: colors.textSecondary, fontFamily: "'Marcellus', serif" }}>{loadingPercent}%</div>
        </div>
      </div>

      <div ref={auraBurstRef} className="fixed w-[100px] h-[100px] rounded-full opacity-0" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%) scale(0)', background: 'radial-gradient(circle, '+colors.textPrimary+' 0%, transparent 70%)', pointerEvents: 'none', zIndex: 90 }} />
      
      <div className="absolute inset-0 mandala-pattern opacity-30" style={{ zIndex: 0, pointerEvents: 'none' }} />
      <div className="fixed left-0 top-0 w-32 h-full arch-pattern" style={{ zIndex: 1, pointerEvents: 'none' }} />
      <div className="fixed right-0 top-0 w-32 h-full arch-pattern" style={{ zIndex: 1, pointerEvents: 'none', transform: 'scaleX(-1)' }} />
      
      <div className="absolute inset-0" style={{ zIndex: 0, pointerEvents: 'none' }}>
        <div ref={ambientLightRef} className="absolute w-[800px] h-[800px] rounded-full" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, rgba(245, 240, 235, 0.08) 0%, transparent 60%)', filter: 'blur(60px)' }} />
        <div ref={glowOrbRef} className="absolute w-[600px] h-[600px] rounded-full opacity-0" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%) scale(0.8)', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(245, 240, 235, 0.05) 40%, transparent 70%)', filter: 'blur(50px)' }} />
      </div>

      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 2, pointerEvents: 'none' }}>
        {[...Array(4)].map((_, i) => (<div key={'orb-'+i} ref={addToOrbs} className="absolute rounded-full opacity-0" style={{ width: (120+i*60)+'px', height: (120+i*60)+'px', left: (10+i*20)+'%', top: (15+i*15)+'%', background: 'radial-gradient(circle, rgba(245, 240, 235, '+(0.06-i*0.01)+') 0%, rgba(255, 255, 255, '+(0.03-i*0.005)+') 50%, transparent 70%)', filter: 'blur(30px)', transform: 'scale(0)', willChange: 'transform' }} />))}
      </div>

      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 2, pointerEvents: 'none' }}>
        <div ref={addToGeometric} className="absolute -top-32 -left-32 w-96 h-96 opacity-0" style={{ transform: 'rotate(-180deg) scale(0)' }}>
          <svg viewBox="0 0 400 400" fill="none"><circle cx="200" cy="200" r="180" stroke={colors.textPrimary} strokeWidth="0.5" opacity="0.2"/><circle cx="200" cy="200" r="140" stroke={colors.textPrimary} strokeWidth="0.3" opacity="0.15"/><circle cx="200" cy="200" r="100" stroke={colors.textPrimary} strokeWidth="0.3" opacity="0.1"/></svg>
        </div>
        <div ref={addToGeometric} className="absolute -bottom-40 -right-40 w-[500px] h-[500px] opacity-0" style={{ transform: 'rotate(-180deg) scale(0)' }}>
          <svg viewBox="0 0 500 500" fill="none"><polygon points="250,30 470,250 250,470 30,250" stroke={colors.textPrimary} strokeWidth="0.5" fill="none" opacity="0.15"/><polygon points="250,80 420,250 250,420 80,250" stroke={colors.textPrimary} strokeWidth="0.3" fill="none" opacity="0.1"/></svg>
        </div>
      </div>

      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 2, pointerEvents: 'none' }}>
        {[...Array(5)].map((_, i) => (<div key={'shape-'+i} ref={addToFloatingShapes} className="absolute opacity-0" style={{ left: (Math.random()*90)+'%', top: (Math.random()*90)+'%', transform: 'translateY(50px)', willChange: 'transform' }}><svg width={20+i*5} height={20+i*5} viewBox="0 0 20 20" fill="none"><path d="M10 0 L20 10 L10 20 L0 10 Z" stroke={colors.textPrimary} strokeWidth="0.5" fill="none" opacity={0.2-i*0.02}/></svg></div>))}
      </div>

      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 3, pointerEvents: 'none' }}>
        {[...Array(15)].map((_, i) => (<div key={'p-'+i} ref={addToParticles} className="absolute rounded-full opacity-0" style={{ width: (2+Math.random()*3)+'px', height: (2+Math.random()*3)+'px', backgroundColor: i%2===0?colors.textPrimary:colors.textSecondary, willChange: 'transform, opacity' }} />))}
      </div>

      <div className="fixed inset-0" style={{ zIndex: 4, pointerEvents: 'none' }}>
        <div ref={addToBorderLines} className="absolute top-24 left-8 right-8 md:left-16 md:right-16 h-px origin-left" style={{ background: 'linear-gradient(90deg, transparent, '+colors.textSecondary+', '+colors.textPrimary+', '+colors.textSecondary+', transparent)', transform: 'scaleX(0)' }} />
        <div ref={addToBorderLines} className="absolute bottom-24 left-8 right-8 md:left-16 md:right-16 h-px origin-right" style={{ background: 'linear-gradient(90deg, transparent, '+colors.textSecondary+', '+colors.textPrimary+', '+colors.textSecondary+', transparent)', transform: 'scaleX(0)' }} />
      </div>

      <div className="relative min-h-screen flex flex-col" style={{ zIndex: 10 }}>
        <header className="flex justify-between items-center px-8 md:px-16 py-8 relative">
          <div ref={logoRef} className="flex items-center gap-4 opacity-0" style={{ transform: 'translateX(-80px) rotateY(-90deg)', transformStyle: 'preserve-3d' }}>
            <div className="w-14 h-14 md:w-16 md:h-16 relative">
              <svg viewBox="0 0 64 64" fill="none" className="w-full h-full relative"><circle cx="32" cy="32" r="28" stroke={colors.textPrimary} strokeWidth="0.5" opacity="0.4"/><circle cx="32" cy="32" r="22" stroke={colors.textPrimary} strokeWidth="0.3" opacity="0.3"/><path d="M32 4C32 4 18 14 18 32C18 50 32 60 32 60" stroke={colors.textPrimary} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M32 4C32 4 46 14 46 32C46 50 32 60 32 60" stroke={colors.textPrimary} strokeWidth="1.5" strokeLinecap="round" fill="none"/><circle cx="32" cy="4" r="3" fill={colors.textPrimary}/><circle cx="32" cy="60" r="3" fill={colors.textPrimary}/><circle cx="32" cy="32" r="4" fill={colors.textAccent} opacity="0.9"/></svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-medium uppercase tracking-[0.3em]" style={{ fontFamily: "'Cinzel', serif", color: colors.textPrimary }}>Rudraksh</span>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] mt-1" style={{ fontFamily: "'Marcellus', serif", color: colors.textSecondary }}>Apartments</span>
            </div>
          </div>
        </header>

        <main className="flex-1 flex items-center justify-center px-8 md:px-16 py-8">
          <div ref={magneticFieldRef} className="relative w-full max-w-5xl">
            <div ref={cardRef} className="relative w-full" style={{ opacity: 0, transform: 'scale(0.7) translateY(100px) rotateX(15deg)', transformStyle: 'preserve-3d' }} onMouseEnter={handleCardEnter} onMouseLeave={handleCardLeave}>
              <div ref={cardGlowRef} className="absolute -inset-8 rounded-3xl opacity-0" style={{ background: 'radial-gradient(ellipse at center, rgba(245, 240, 235, 0.1) 0%, rgba(255, 255, 255, 0.05) 40%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
              <svg className="absolute -inset-1 w-[calc(100%+8px)] h-[calc(100%+8px)]" style={{ pointerEvents: 'none' }}><rect ref={cardBorderRef} x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="16" fill="none" stroke={colors.textPrimary} strokeWidth="1" className="animated-border" opacity="0.3"/></svg>
              <div className="relative rounded-2xl overflow-hidden" style={{ background: 'rgba(125, 102, 88, 0.6)', border: '1px solid rgba(245, 240, 235, 0.15)', boxShadow: '0 25px 70px rgba(0, 0, 0, 0.15), 0 0 40px rgba(245, 240, 235, 0.05)' }}>
                <div className="absolute inset-0 card-shine" style={{ pointerEvents: 'none' }} />
                <div className="relative px-8 md:px-20 py-16 md:py-24 text-center">
                  <div className="flex justify-center mb-8" style={{ pointerEvents: 'none' }}><svg viewBox="0 0 150 50" fill="none" className="w-40 h-12"><path d="M0,25 Q37.5,5 75,25 Q112.5,45 150,25" stroke={colors.textPrimary} strokeWidth="0.5" fill="none" opacity="0.4"/><circle cx="75" cy="25" r="6" fill="none" stroke={colors.textPrimary} strokeWidth="0.5" opacity="0.3"/><circle cx="75" cy="25" r="3" fill={colors.textAccent} opacity="0.5"/><circle cx="25" cy="25" r="2" fill={colors.textPrimary} opacity="0.3"/><circle cx="125" cy="25" r="2" fill={colors.textPrimary} opacity="0.3"/></svg></div>
                  <div className="flex justify-center mb-8" style={{ pointerEvents: 'none' }}><div className="relative"><svg viewBox="0 0 56 56" fill="none" className="w-14 h-14 relative"><path d="M28 2C28 2 14 12 14 28C14 44 28 54 28 54" stroke={colors.textPrimary} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M28 2C28 2 42 12 42 28C42 44 28 54 28 54" stroke={colors.textPrimary} strokeWidth="1.5" strokeLinecap="round" fill="none"/><path d="M28 8C28 8 18 16 18 28C18 40 28 48 28 48" stroke={colors.textSecondary} strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.5"/><path d="M28 8C28 8 38 16 38 28C38 40 28 48 28 48" stroke={colors.textSecondary} strokeWidth="0.5" strokeLinecap="round" fill="none" opacity="0.5"/><circle cx="28" cy="2" r="2.5" fill={colors.textPrimary}/><circle cx="28" cy="54" r="2.5" fill={colors.textPrimary}/><circle cx="28" cy="28" r="4" fill={colors.textAccent} opacity="0.9"/></svg></div></div>
                  <h1 ref={heroTextRef} className="text-5xl md:text-7xl lg:text-8xl font-light mb-6" style={{ fontFamily: "'Cinzel', serif", letterSpacing: '0.12em', lineHeight: 1.1, pointerEvents: 'none', color: colors.textPrimary, opacity: 0 }}>RUDRAKSH</h1>
                  <div ref={heroSubRef} className="flex items-center justify-center gap-6 mb-8" style={{ opacity: 0, transform: 'translateY(50px)', pointerEvents: 'none' }}><span className="w-20 h-px" style={{ background: 'linear-gradient(to right, transparent, '+colors.textPrimary+')' }} /><span className="text-lg md:text-xl uppercase tracking-[0.4em]" style={{ fontFamily: "'Marcellus', serif", color: colors.textSecondary }}>Apartments</span><span className="w-20 h-px" style={{ background: 'linear-gradient(to left, transparent, '+colors.textPrimary+')' }} /></div>
                  <p ref={taglineRef} className="text-xl md:text-2xl lg:text-3xl italic mb-12" style={{ fontFamily: "'Cormorant Garamond', serif", color: colors.textPrimary, fontWeight: 300, opacity: 0, pointerEvents: 'none' }}>Between stillness & city</p>
                  <div className="flex justify-center gap-16 md:gap-24 mb-14" style={{ pointerEvents: 'none' }}>{[{ value: '4', label: 'BHK' }, { value: '2800', label: 'Sq. Ft.' }, { value: '∞', label: 'Elegance' }].map((stat, i) => (<div key={i} className="text-center relative"><div className="text-4xl md:text-5xl font-light" style={{ fontFamily: "'Cinzel', serif", color: colors.textPrimary }}>{stat.value}</div><div className="text-[10px] uppercase tracking-[0.3em] mt-2" style={{ fontFamily: "'Marcellus', serif", color: colors.textSecondary }}>{stat.label}</div></div>))}</div>
                  <div className="relative inline-block" style={{ zIndex: 100 }}>
                    <div ref={buttonRippleRef} className="absolute inset-0 rounded-full pulse-ring" style={{ border: '2px solid '+colors.textPrimary, opacity: 0.4, pointerEvents: 'none' }} />
                    <div ref={buttonGlowRef} className="absolute inset-0 rounded-full opacity-0" style={{ background: 'radial-gradient(circle, '+colors.glowPrimary+' 0%, '+colors.glowSecondary+' 50%, transparent 70%)', filter: 'blur(25px)', transform: 'scale(1.5)', pointerEvents: 'none' }} />
                    <button ref={buttonRef} type="button" onClick={handleButtonClick} onMouseEnter={handleButtonEnter} onMouseLeave={handleButtonLeave} className="relative px-14 md:px-20 py-5 md:py-6 rounded-full overflow-hidden group" style={{ background: 'rgba(245, 240, 235, 0.15)', border: '1px solid rgba(245, 240, 235, 0.3)', backdropFilter: 'blur(10px)', boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)', opacity: 0, transform: 'scale(0.5) translateY(40px)', cursor: 'pointer', position: 'relative', zIndex: 100 }}><div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)' }} /><span className="text-sm md:text-base uppercase tracking-[0.35em] relative" style={{ fontFamily: "'Marcellus', serif", color: colors.textPrimary, pointerEvents: 'none' }}>Explore the Home</span></button>
                  </div>
                  <div className="flex justify-center mt-14" style={{ pointerEvents: 'none' }}><svg viewBox="0 0 200 50" fill="none" className="w-48 h-12"><path d="M0,25 L70,25" stroke={colors.textPrimary} strokeWidth="0.5" opacity="0.3"/><path d="M130,25 L200,25" stroke={colors.textPrimary} strokeWidth="0.5" opacity="0.3"/><polygon points="100,8 115,25 100,42 85,25" stroke={colors.textPrimary} strokeWidth="0.5" fill="none" opacity="0.3"/><polygon points="100,15 108,25 100,35 92,25" stroke={colors.textAccent} strokeWidth="0.5" fill="none" opacity="0.25"/><circle cx="100" cy="25" r="3" fill={colors.textPrimary} opacity="0.4"/></svg></div>
                </div>
              </div>
              {[{ pos: '-top-6 -left-6', path: 'M0,48 L0,12 Q0,0 12,0 L48,0', cx: 6, cy: 6 },{ pos: '-top-6 -right-6', path: 'M48,48 L48,12 Q48,0 36,0 L0,0', cx: 42, cy: 6 },{ pos: '-bottom-6 -left-6', path: 'M0,0 L0,36 Q0,48 12,48 L48,48', cx: 6, cy: 42 },{ pos: '-bottom-6 -right-6', path: 'M48,0 L48,36 Q48,48 36,48 L0,48', cx: 42, cy: 42 }].map((corner, i) => (<div key={i} className={'absolute '+corner.pos+' w-12 h-12'} style={{ pointerEvents: 'none' }}><svg viewBox="0 0 48 48" fill="none" className="w-full h-full"><path d={corner.path} stroke={colors.textPrimary} strokeWidth="1" fill="none" opacity="0.4"/><circle cx={corner.cx} cy={corner.cy} r="3" fill={colors.textAccent} opacity="0.6"/></svg></div>))}
            </div>
          </div>
        </main>

        <div ref={soundControlsRef} className="absolute bottom-10 left-8 md:left-16 flex items-center gap-4 opacity-0" style={{ transform: 'translateX(-50px)' }}><button onClick={() => setIsMuted(!isMuted)} className="w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 group relative" style={{ backgroundColor: 'rgba(245, 240, 235, 0.1)', border: '1px solid rgba(245, 240, 235, 0.2)', backdropFilter: 'blur(10px)' }}><div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'radial-gradient(circle, '+colors.glowPrimary+' 0%, transparent 70%)' }} />{isMuted ? (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 relative" stroke={colors.textSecondary} strokeWidth="1.5"><path d="M11 5L6 9H2v6h4l5 4V5z" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>) : (<svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 relative" stroke={colors.textSecondary} strokeWidth="1.5"><path d="M11 5L6 9H2v6h4l5 4V5z" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" /></svg>)}</button><span className="text-[10px] uppercase tracking-[0.2em] hidden md:block" style={{ fontFamily: "'Marcellus', serif", color: colors.textSecondary }}>{isMuted ? 'Unmute' : 'Sound'}</span></div>
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ pointerEvents: 'none' }}><div className="h-full mx-8 md:mx-16" style={{ background: 'linear-gradient(90deg, transparent, '+colors.textSecondary+', '+colors.textPrimary+', '+colors.textSecondary+', transparent)', opacity: 0.2 }} /></div>
      </div>
    </div>
  );
};

export default HomePage;