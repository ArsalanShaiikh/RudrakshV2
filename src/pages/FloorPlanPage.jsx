import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const FloorPlanPage = ({ onClose, onRoomSelect }) => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const logoRef = useRef(null);
  const closeRef = useRef(null);
  const floorPlanRef = useRef(null);
  const floorPlanContainerRef = useRef(null);
  const floorPlanGlowRef = useRef(null);
  const carouselRef = useRef(null);
  const carouselItemsRef = useRef([]);
  const soundControlsRef = useRef(null);
  const particlesRef = useRef([]);
  const orbsRef = useRef([]);
  const geometricRef = useRef([]);
  const borderLinesRef = useRef([]);
  const roomHotspotsRef = useRef([]);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const loadingRef = useRef(null);
  const loadingProgressRef = useRef(null);
  const loadingTextRef = useRef(null);
  const ambientLightRef = useRef(null);
  const glowOrbRef = useRef(null);
  const compassRef = useRef(null);
  const legendRef = useRef(null);
  const statsRef = useRef([]);

  const [activeRoom, setActiveRoom] = useState('Living');
  const [isMuted, setIsMuted] = useState(false);
  const [hoveredRoom, setHoveredRoom] = useState(null);

  const rooms = [
    { id: 'Arrival', name: 'Arrival Space', description: 'Grand entrance foyer', x: 15, y: 22, sqft: '180', image: '/arrival.jpg' },
    { id: 'Living', name: 'Family Lounge', description: 'Spacious living area', x: 37, y: 28, sqft: '650', image: '/livingroom.jpg' },
    { id: 'Kitchen', name: 'Culinary Heart', description: 'Modern kitchen space', x: 37, y: 62, sqft: '320', image: '/kitchen.jpg' },
    { id: 'Bedroom', name: 'Private Retreat', description: 'Master bedroom suite', x: 62, y: 28, sqft: '480', image: '/bedroom.jpg' },
    { id: 'Balcony', name: 'Open-Air Escape', description: 'Scenic outdoor space', x: 15, y: 62, sqft: '220', image: '/balcony.jpg' },
    { id: 'Kids Bedroom 1', name: 'Kids Haven 1', description: '360° immersive space', x: 85, y: 22, sqft: '280', image: '/marzipano/tiles/0-kids_bedroom_final_01/preview.jpg', is360: true },
    { id: 'Kids Bedroom 2', name: 'Kids Haven 2', description: '360° cozy retreat', x: 85, y: 68, sqft: '260', image: '/marzipano/tiles/1-kids_bedroom_final_02/preview.jpg', is360: true },
  ];

  // Mouse tracking for custom cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current && cursorDotRef.current) {
        gsap.to(cursorRef.current, { x: e.clientX, y: e.clientY, duration: 0.5, ease: 'power2.out' });
        gsap.to(cursorDotRef.current, { x: e.clientX, y: e.clientY, duration: 0.1 });
      }
      if (ambientLightRef.current) {
        gsap.to(ambientLightRef.current, {
          x: (e.clientX - window.innerWidth / 2) * 0.3,
          y: (e.clientY - window.innerHeight / 2) * 0.3,
          duration: 1.5,
          ease: 'power2.out'
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Loading and reveal animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const loadingTl = gsap.timeline({
        onComplete: () => startRevealAnimation()
      });

      loadingTl
        .to(loadingTextRef.current, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to(loadingProgressRef.current, { width: '100%', duration: 1.2, ease: 'power2.inOut' })
        .to(loadingTextRef.current, { opacity: 0, y: -20, duration: 0.3 })
        .to(loadingRef.current, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const startRevealAnimation = () => {
    const masterTl = gsap.timeline();

    // Border lines
    masterTl.to(borderLinesRef.current, { scaleX: 1, duration: 1, stagger: 0.1, ease: 'power3.inOut' }, 0);

    // Logo
    masterTl.fromTo(logoRef.current, 
      { opacity: 0, x: -60, rotationY: -45 }, 
      { opacity: 1, x: 0, rotationY: 0, duration: 1, ease: 'power3.out' }, 0.2);

    // Close button
    masterTl.fromTo(closeRef.current, 
      { opacity: 0, scale: 0, rotation: -180 }, 
      { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(2)' }, 0.3);

    // Title
    masterTl.fromTo(titleRef.current, 
      { opacity: 0, y: 30, filter: 'blur(10px)' }, 
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' }, 0.4);

    // Subtitle
    masterTl.fromTo(subtitleRef.current, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, 0.6);

    // Floor plan container
    masterTl.fromTo(floorPlanContainerRef.current,
      { opacity: 0, scale: 0.85, y: 40 },
      { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0.5);

    // Floor plan glow
    masterTl.to(floorPlanGlowRef.current, { opacity: 0.6, duration: 1 }, 0.8);

    // Room hotspots - staggered
    masterTl.fromTo(roomHotspotsRef.current,
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }, 1);

    // Compass
    masterTl.fromTo(compassRef.current,
      { opacity: 0, rotation: -90, scale: 0 },
      { opacity: 1, rotation: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }, 1.2);

    // Legend
    masterTl.fromTo(legendRef.current,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' }, 1.3);

    // Stats
    masterTl.fromTo(statsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 1.4);

    // Carousel
    masterTl.fromTo(carouselRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.2);

    // Carousel items
    masterTl.fromTo('.carousel-item',
      { opacity: 0, y: 30, scale: 0.8 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(1.7)' }, 1.4);

    // Sound controls
    masterTl.fromTo(soundControlsRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, 1.5);

    // Background effects
    masterTl.to(glowOrbRef.current, { opacity: 0.4, scale: 1, duration: 1.5, ease: 'power2.out' }, 0.5);
    masterTl.fromTo(orbsRef.current,
      { opacity: 0, scale: 0 },
      { opacity: 0.3, scale: 1, duration: 1, stagger: 0.1, ease: 'elastic.out(1, 0.5)' }, 0.8);
    masterTl.fromTo(geometricRef.current,
      { opacity: 0, rotation: -90, scale: 0 },
      { opacity: 0.15, rotation: 0, scale: 1, duration: 1, stagger: 0.15, ease: 'back.out(1.7)' }, 0.6);
    masterTl.fromTo(particlesRef.current,
      { opacity: 0 },
      { opacity: 0.5, duration: 1, stagger: 0.02 }, 1);

    // Continuous animations
    gsap.to(glowOrbRef.current, { scale: 1.15, opacity: 0.25, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });

    orbsRef.current.forEach((orb, i) => {
      if (orb) {
        gsap.to(orb, { y: `+=${12 + i * 6}`, x: `+=${6 + i * 3}`, duration: 5 + i * 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
      }
    });

    geometricRef.current.forEach((geo, i) => {
      if (geo) {
        gsap.to(geo, { rotation: i % 2 === 0 ? 360 : -360, duration: 50 + i * 15, repeat: -1, ease: 'none', delay: 2 });
      }
    });

    particlesRef.current.forEach((particle, i) => {
      if (particle) {
        gsap.set(particle, { x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight });
        gsap.to(particle, {
          y: `-=${60 + Math.random() * 100}`,
          x: `+=${(Math.random() - 0.5) * 50}`,
          duration: 10 + Math.random() * 8,
          repeat: -1,
          ease: 'none',
          delay: 2,
          onRepeat: () => gsap.set(particle, { y: window.innerHeight + 20, x: Math.random() * window.innerWidth })
        });
        gsap.to(particle, { opacity: Math.random() * 0.4 + 0.1, duration: 2 + Math.random() * 2, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 2 });
      }
    });

    // Compass rotation
    gsap.to(compassRef.current?.querySelector('.compass-needle'), {
      rotation: 5,
      duration: 3,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay: 2
    });
  };

  const handleRoomClick = (room) => {
    setActiveRoom(room.id);

    // Pulse animation on hotspot
    const hotspot = roomHotspotsRef.current.find(h => h?.dataset?.room === room.id);
    if (hotspot) {
      gsap.fromTo(hotspot.querySelector('.hotspot-ring'),
        { scale: 1, opacity: 0.8 },
        { scale: 2, opacity: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  };

  const handleRoomNavigate = (room) => {
    if (onRoomSelect) {
      // Exit animation
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => onRoomSelect(room.id)
      });
    }
  };

  const handleCloseEnter = () => {
    gsap.to(closeRef.current, { rotation: 90, scale: 1.15, backgroundColor: 'rgba(193, 127, 89, 0.3)', duration: 0.3, ease: 'power2.out' });
    gsap.to(cursorRef.current, { scale: 1.5, duration: 0.3 });
  };

  const handleCloseLeave = () => {
    gsap.to(closeRef.current, { rotation: 0, scale: 1, backgroundColor: 'rgba(193, 127, 89, 0.1)', duration: 0.3, ease: 'power2.out' });
    gsap.to(cursorRef.current, { scale: 1, duration: 0.3 });
  };

  const handleCarouselItemEnter = (index) => {
    gsap.to(carouselItemsRef.current[index], { scale: 1.08, y: -8, boxShadow: '0 15px 40px rgba(193, 127, 89, 0.4)', duration: 0.3, ease: 'power2.out' });
    gsap.to(cursorRef.current, { scale: 1.5, duration: 0.3 });
  };

  const handleCarouselItemLeave = (index) => {
    gsap.to(carouselItemsRef.current[index], { scale: 1, y: 0, boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)', duration: 0.3, ease: 'power2.out' });
    gsap.to(cursorRef.current, { scale: 1, duration: 0.3 });
  };

  const handleHotspotEnter = (room) => {
    setHoveredRoom(room.id);
    gsap.to(cursorRef.current, { scale: 2, duration: 0.3 });
  };

  const handleHotspotLeave = () => {
    setHoveredRoom(null);
    gsap.to(cursorRef.current, { scale: 1, duration: 0.3 });
  };

  const addToParticles = (el) => { if (el && !particlesRef.current.includes(el)) particlesRef.current.push(el); };
  const addToOrbs = (el) => { if (el && !orbsRef.current.includes(el)) orbsRef.current.push(el); };
  const addToGeometric = (el) => { if (el && !geometricRef.current.includes(el)) geometricRef.current.push(el); };
  const addToBorderLines = (el) => { if (el && !borderLinesRef.current.includes(el)) borderLinesRef.current.push(el); };
  const addToHotspots = (el) => { if (el && !roomHotspotsRef.current.includes(el)) roomHotspotsRef.current.push(el); };
  const addToCarouselItems = (el) => { if (el && !carouselItemsRef.current.includes(el)) carouselItemsRef.current.push(el); };
  const addToStats = (el) => { if (el && !statsRef.current.includes(el)) statsRef.current.push(el); };

  const cssStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Marcellus&display=swap');
    
    .gradient-text { 
      background: linear-gradient(135deg, #e8c4a0 0%, #c9a87c 25%, #d4b896 50%, #c17f59 75%, #a65d3f 100%); 
      -webkit-background-clip: text; 
      -webkit-text-fill-color: transparent; 
      background-clip: text; 
    }
    
    .glow-text { 
      text-shadow: 0 0 10px rgba(193, 127, 89, 0.5), 0 0 20px rgba(193, 127, 89, 0.3), 0 0 40px rgba(193, 127, 89, 0.2); 
    }
    
    .card-shine { 
      background: linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.03) 45%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.03) 55%, transparent 60%); 
      background-size: 200% 200%; 
      animation: shine 8s ease-in-out infinite; 
    }
    
    @keyframes shine { 
      0% { background-position: 200% 0; } 
      100% { background-position: -200% 0; } 
    }
    
    .floor-plan-glow {
      filter: drop-shadow(0 0 30px rgba(193, 127, 89, 0.3));
    }
    
    .hotspot-pulse {
      animation: hotspotPulse 2s ease-in-out infinite;
    }
    
    @keyframes hotspotPulse {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.1); opacity: 0.8; }
    }
    
    .carousel-item {
      opacity: 0;
      transform: translateY(30px) scale(0.8);
    }
    
    .room-tooltip {
      opacity: 0;
      transform: translateY(10px) scale(0.9);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      pointer-events: none;
    }
    
    .room-tooltip.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    .noise-overlay {
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    }
  `;

  return (
    <div ref={containerRef} className="min-h-screen w-full relative overflow-hidden" style={{ background: '#0a0908', cursor: 'none' }}>
      <style>{cssStyles}</style>

      {/* Custom Cursor */}
      <div ref={cursorRef} className="fixed w-10 h-10 mix-blend-difference" style={{ zIndex: 9999, transform: 'translate(-50%, -50%)', border: '1px solid rgba(255,255,255,0.5)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div ref={cursorDotRef} className="fixed w-2 h-2 bg-white rounded-full mix-blend-difference" style={{ zIndex: 9999, transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />

      {/* Loading Screen */}
      <div ref={loadingRef} className="fixed inset-0 flex flex-col items-center justify-center" style={{ zIndex: 100, background: 'linear-gradient(135deg, #0a0908 0%, #1a1512 50%, #0d0b09 100%)' }}>
        <div ref={loadingTextRef} className="text-xl md:text-2xl font-light tracking-[0.4em] uppercase mb-6" style={{ fontFamily: "'Cinzel', serif", color: '#c17f59', opacity: 0, transform: 'translateY(10px)' }}>Floor Plan</div>
        <div className="w-32 h-px bg-[#2a2420] relative overflow-hidden">
          <div ref={loadingProgressRef} className="absolute inset-y-0 left-0 w-0" style={{ background: 'linear-gradient(90deg, #a65d3f, #c17f59, #d4a574)' }} />
        </div>
      </div>

      {/* Background */}
      <div className="absolute inset-0" style={{ zIndex: 0, pointerEvents: 'none' }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(193, 127, 89, 0.08) 0%, transparent 50%), linear-gradient(180deg, #0a0908 0%, #12100e 50%, #0a0908 100%)' }} />
        <div ref={ambientLightRef} className="absolute w-[800px] h-[800px] rounded-full" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, rgba(193, 127, 89, 0.06) 0%, transparent 70%)', filter: 'blur(60px)' }} />
        <div ref={glowOrbRef} className="absolute w-[600px] h-[600px] rounded-full opacity-0" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%) scale(0.8)', background: 'radial-gradient(circle, rgba(193, 127, 89, 0.12) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      {/* Noise Overlay */}
      <div className="absolute inset-0 noise-overlay opacity-[0.02]" style={{ zIndex: 1, pointerEvents: 'none' }} />

      {/* Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 2, pointerEvents: 'none' }}>
        {[...Array(5)].map((_, i) => (
          <div key={`orb-${i}`} ref={addToOrbs} className="absolute rounded-full opacity-0" style={{ width: `${100 + i * 50}px`, height: `${100 + i * 50}px`, left: `${10 + i * 20}%`, top: `${15 + i * 12}%`, background: `radial-gradient(circle, rgba(193, 127, 89, ${0.05 - i * 0.008}) 0%, transparent 70%)`, filter: 'blur(25px)' }} />
        ))}
      </div>

      {/* Geometric Decorations */}
      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 2, pointerEvents: 'none' }}>
        <div ref={addToGeometric} className="absolute -top-24 -left-24 w-80 h-80 opacity-0">
          <svg viewBox="0 0 300 300" fill="none">
            <circle cx="150" cy="150" r="140" stroke="#c17f59" strokeWidth="0.5" opacity="0.3"/>
            <circle cx="150" cy="150" r="100" stroke="#c17f59" strokeWidth="0.3" opacity="0.2"/>
            <circle cx="150" cy="150" r="60" stroke="#c17f59" strokeWidth="0.3" opacity="0.15"/>
          </svg>
        </div>
        <div ref={addToGeometric} className="absolute -bottom-32 -right-32 w-96 h-96 opacity-0">
          <svg viewBox="0 0 350 350" fill="none">
            <polygon points="175,20 330,175 175,330 20,175" stroke="#c17f59" strokeWidth="0.5" fill="none" opacity="0.2"/>
            <polygon points="175,60 290,175 175,290 60,175" stroke="#c17f59" strokeWidth="0.3" fill="none" opacity="0.15"/>
          </svg>
        </div>
        <div ref={addToGeometric} className="absolute top-1/4 -right-16 w-48 h-48 opacity-0">
          <svg viewBox="0 0 200 200" fill="none">
            <path d="M100,10 L190,100 L100,190 L10,100 Z" stroke="#d4a574" strokeWidth="0.5" fill="none" opacity="0.2"/>
          </svg>
        </div>
      </div>

      {/* Floating Particles */}
      <div className="fixed inset-0 overflow-hidden" style={{ zIndex: 3, pointerEvents: 'none' }}>
        {[...Array(30)].map((_, i) => (
          <div key={`p-${i}`} ref={addToParticles} className="absolute rounded-full opacity-0" style={{ width: `${2 + Math.random() * 2}px`, height: `${2 + Math.random() * 2}px`, backgroundColor: i % 3 === 0 ? '#c17f59' : i % 3 === 1 ? '#d4a574' : '#a65d3f', boxShadow: `0 0 ${3 + Math.random() * 4}px ${i % 2 === 0 ? '#c17f59' : '#d4a574'}` }} />
        ))}
      </div>

      {/* Border Lines */}
      <div className="fixed inset-0" style={{ zIndex: 4, pointerEvents: 'none' }}>
        <div ref={addToBorderLines} className="absolute top-20 left-8 right-8 md:left-16 md:right-16 h-px origin-left" style={{ background: 'linear-gradient(90deg, transparent, rgba(193, 127, 89, 0.3), transparent)', transform: 'scaleX(0)' }} />
        <div ref={addToBorderLines} className="absolute bottom-24 left-8 right-8 md:left-16 md:right-16 h-px origin-right" style={{ background: 'linear-gradient(90deg, transparent, rgba(193, 127, 89, 0.3), transparent)', transform: 'scaleX(0)' }} />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 md:px-16 py-6" style={{ zIndex: 20 }}>
        {/* Logo */}
        <div ref={logoRef} className="flex items-center gap-4 opacity-0">
          <div className="w-12 h-12 md:w-14 md:h-14 relative">
            <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
              <circle cx="28" cy="28" r="26" stroke="#c17f59" strokeWidth="0.5" opacity="0.4"/>
              <path d="M28 4C28 4 16 12 16 28C16 44 28 52 28 52" stroke="#d4a574" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              <path d="M28 4C28 4 40 12 40 28C40 44 28 52 28 52" stroke="#d4a574" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              <circle cx="28" cy="4" r="2.5" fill="#c17f59"/>
              <circle cx="28" cy="52" r="2.5" fill="#c17f59"/>
              <circle cx="28" cy="28" r="3" fill="#d4a574" opacity="0.8"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-medium uppercase tracking-[0.25em] gradient-text glow-text" style={{ fontFamily: "'Cinzel', serif" }}>Rudraksh</span>
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em]" style={{ fontFamily: "'Marcellus', serif", color: '#8b7355' }}>Apartments</span>
          </div>
        </div>

        {/* Close Button */}
        <button ref={closeRef} onClick={onClose} onMouseEnter={handleCloseEnter} onMouseLeave={handleCloseLeave} className="w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full opacity-0" style={{ backgroundColor: 'rgba(193, 127, 89, 0.1)', border: '1px solid rgba(193, 127, 89, 0.3)', backdropFilter: 'blur(10px)' }}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" className="w-5 h-5" style={{ stroke: '#c17f59' }}>
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="6" y1="18" x2="18" y2="6" />
          </svg>
        </button>
      </header>

      {/* Title Section */}
      <div className="absolute top-24 left-0 right-0 text-center" style={{ zIndex: 15, pointerEvents: 'none' }}>
        <h1 ref={titleRef} className="text-3xl md:text-4xl lg:text-5xl font-light gradient-text glow-text opacity-0" style={{ fontFamily: "'Cinzel', serif", letterSpacing: '0.15em' }}>
          4BHK Floor Plan
        </h1>
        <p ref={subtitleRef} className="text-sm md:text-base mt-2 italic opacity-0" style={{ fontFamily: "'Cormorant Garamond', serif", color: '#8b7355' }}>
          2,800 sq. ft. of thoughtfully designed living space
        </p>
      </div>

      {/* Main Floor Plan */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[92vw] md:w-[75vw] lg:w-[65vw] max-w-5xl" style={{ zIndex: 10, marginTop: '10px' }}>
        <div ref={floorPlanContainerRef} className="relative opacity-0">
          {/* Glow behind floor plan */}
          <div ref={floorPlanGlowRef} className="absolute -inset-8 rounded-3xl opacity-0" style={{ background: 'radial-gradient(ellipse at center, rgba(193, 127, 89, 0.15) 0%, transparent 70%)', filter: 'blur(30px)', pointerEvents: 'none' }} />

          {/* Floor Plan Card */}
          <div className="relative rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(145deg, rgba(20, 18, 16, 0.95) 0%, rgba(15, 13, 11, 0.98) 100%)', border: '1px solid rgba(193, 127, 89, 0.2)', boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5), 0 0 100px rgba(193, 127, 89, 0.08)' }}>
            <div className="absolute inset-0 card-shine" style={{ pointerEvents: 'none' }} />

            {/* SVG Floor Plan */}
            <div ref={floorPlanRef} className="relative p-4 md:p-8">
              <svg viewBox="0 0 500 320" className="w-full h-auto floor-plan-glow">
                {/* Background pattern */}
                <defs>
                  <pattern id="grid-pattern" width="25" height="25" patternUnits="userSpaceOnUse">
                    <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgba(193, 127, 89, 0.08)" strokeWidth="0.5"/>
                  </pattern>
                  <linearGradient id="room-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(193, 127, 89, 0.15)" />
                    <stop offset="100%" stopColor="rgba(166, 93, 63, 0.08)" />
                  </linearGradient>
                  <filter id="room-glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                <rect x="0" y="0" width="500" height="320" fill="url(#grid-pattern)" />

                {/* Outer boundary */}
                <rect x="20" y="20" width="460" height="280" fill="none" stroke="#c17f59" strokeWidth="2" rx="4" opacity="0.4"/>

                {/* Rooms */}
                {/* Arrival Space */}
                <g className="room-group">
                  <rect x="30" y="30" width="80" height="100" fill="url(#room-gradient)" stroke="#c17f59" strokeWidth="1.5" rx="3" filter="url(#room-glow)"/>
                  <text x="70" y="70" fontSize="10" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Arrival</text>
                  <text x="70" y="85" fontSize="8" fill="#8b7355" textAnchor="middle">Space</text>
                  <text x="70" y="115" fontSize="7" fill="#6b5d50" textAnchor="middle">180 sq.ft</text>
                </g>

                {/* Living Room */}
                <g className="room-group">
                  <rect x="120" y="30" width="130" height="100" fill="url(#room-gradient)" stroke="#c17f59" strokeWidth="1.5" rx="3" filter="url(#room-glow)"/>
                  <text x="185" y="65" fontSize="11" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Family</text>
                  <text x="185" y="82" fontSize="9" fill="#8b7355" textAnchor="middle">Lounge</text>
                  <text x="185" y="115" fontSize="7" fill="#6b5d50" textAnchor="middle">650 sq.ft</text>
                  {/* Furniture hints */}
                  <rect x="135" y="95" width="40" height="15" fill="none" stroke="#6b5d50" strokeWidth="0.5" rx="2" opacity="0.5"/>
                  <rect x="185" y="95" width="40" height="15" fill="none" stroke="#6b5d50" strokeWidth="0.5" rx="2" opacity="0.5"/>
                </g>

                {/* Bedroom */}
                <g className="room-group">
                  <rect x="260" y="30" width="100" height="100" fill="url(#room-gradient)" stroke="#c17f59" strokeWidth="1.5" rx="3" filter="url(#room-glow)"/>
                  <text x="310" y="65" fontSize="10" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Private</text>
                  <text x="310" y="82" fontSize="9" fill="#8b7355" textAnchor="middle">Retreat</text>
                  <text x="310" y="115" fontSize="7" fill="#6b5d50" textAnchor="middle">480 sq.ft</text>
                  {/* Bed hint */}
                  <rect x="275" y="45" width="30" height="50" fill="none" stroke="#6b5d50" strokeWidth="0.5" rx="2" opacity="0.5"/>
                </g>

                {/* Kids Bedroom 1 */}
                <g className="room-group">
                  <rect x="370" y="30" width="100" height="100" fill="url(#room-gradient)" stroke="#c17f59" strokeWidth="1.5" rx="3" filter="url(#room-glow)"/>
                  <text x="420" y="60" fontSize="9" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Kids</text>
                  <text x="420" y="75" fontSize="8" fill="#8b7355" textAnchor="middle">Haven 1</text>
                  <text x="420" y="95" fontSize="7" fill="#6b5d50" textAnchor="middle">280 sq.ft</text>
                  {/* 360 badge */}
                  <circle cx="420" cy="115" r="10" fill="rgba(193, 127, 89, 0.3)" stroke="#c17f59" strokeWidth="1"/>
                  <text x="420" y="118" fontSize="6" fill="#c17f59" textAnchor="middle" fontWeight="bold">360°</text>
                </g>

                {/* Balcony */}
                <g className="room-group">
                  <rect x="30" y="140" width="80" height="90" fill="rgba(193, 127, 89, 0.08)" stroke="#c17f59" strokeWidth="1.5" rx="3" strokeDasharray="4,2"/>
                  <text x="70" y="175" fontSize="9" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Open-Air</text>
                  <text x="70" y="190" fontSize="8" fill="#8b7355" textAnchor="middle">Escape</text>
                  <text x="70" y="215" fontSize="7" fill="#6b5d50" textAnchor="middle">220 sq.ft</text>
                  {/* Plant hints */}
                  <circle cx="45" cy="205" r="6" fill="none" stroke="#6b5d50" strokeWidth="0.5" opacity="0.5"/>
                  <circle cx="95" cy="205" r="6" fill="none" stroke="#6b5d50" strokeWidth="0.5" opacity="0.5"/>
                </g>

                {/* Kitchen */}
                <g className="room-group">
                  <rect x="120" y="140" width="130" height="90" fill="url(#room-gradient)" stroke="#c17f59" strokeWidth="1.5" rx="3" filter="url(#room-glow)"/>
                  <text x="185" y="170" fontSize="10" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Culinary</text>
                  <text x="185" y="187" fontSize="9" fill="#8b7355" textAnchor="middle">Heart</text>
                  <text x="185" y="215" fontSize="7" fill="#6b5d50" textAnchor="middle">320 sq.ft</text>
                  {/* Counter hint */}
                  <rect x="130" y="200" width="110" height="10" fill="none" stroke="#6b5d50" strokeWidth="0.5" rx="1" opacity="0.5"/>
                </g>

                {/* Bathroom */}
                <g className="room-group">
                  <rect x="260" y="140" width="60" height="50" fill="rgba(193, 127, 89, 0.06)" stroke="#c17f59" strokeWidth="1" rx="3"/>
                  <text x="290" y="168" fontSize="8" fill="#8b7355" textAnchor="middle">Bath</text>
                </g>

                {/* Hallway */}
                <rect x="260" y="195" width="100" height="35" fill="rgba(193, 127, 89, 0.03)" stroke="#c17f59" strokeWidth="0.5" rx="2" strokeDasharray="3,3" opacity="0.5"/>

                {/* Kids Bedroom 2 */}
                <g className="room-group">
                  <rect x="370" y="140" width="100" height="130" fill="url(#room-gradient)" stroke="#c17f59" strokeWidth="1.5" rx="3" filter="url(#room-glow)"/>
                  <text x="420" y="190" fontSize="9" fill="#d4a574" textAnchor="middle" style={{ fontFamily: 'Cinzel, serif' }}>Kids</text>
                  <text x="420" y="205" fontSize="8" fill="#8b7355" textAnchor="middle">Haven 2</text>
                  <text x="420" y="225" fontSize="7" fill="#6b5d50" textAnchor="middle">260 sq.ft</text>
                  {/* 360 badge */}
                  <circle cx="420" cy="245" r="10" fill="rgba(193, 127, 89, 0.3)" stroke="#c17f59" strokeWidth="1"/>
                  <text x="420" y="248" fontSize="6" fill="#c17f59" textAnchor="middle" fontWeight="bold">360°</text>
                </g>

                {/* Door indicators */}
                <line x1="110" y1="70" x2="120" y2="70" stroke="#d4a574" strokeWidth="3" strokeLinecap="round"/>
                <line x1="250" y1="70" x2="260" y2="70" stroke="#d4a574" strokeWidth="3" strokeLinecap="round"/>
                <line x1="360" y1="70" x2="370" y2="70" stroke="#d4a574" strokeWidth="3" strokeLinecap="round"/>
                <line x1="185" y1="130" x2="185" y2="140" stroke="#d4a574" strokeWidth="3" strokeLinecap="round"/>

                {/* Scale bar */}
                <g transform="translate(30, 290)">
                  <line x1="0" y1="0" x2="60" y2="0" stroke="#8b7355" strokeWidth="1"/>
                  <line x1="0" y1="-4" x2="0" y2="4" stroke="#8b7355" strokeWidth="1"/>
                  <line x1="60" y1="-4" x2="60" y2="4" stroke="#8b7355" strokeWidth="1"/>
                  <text x="30" y="15" fontSize="8" fill="#6b5d50" textAnchor="middle" style={{ fontFamily: 'Marcellus, serif' }}>5 meters</text>
                </g>
              </svg>

              {/* Interactive Hotspots */}
              {rooms.map((room) => (
                <div
                  key={room.id}
                  ref={addToHotspots}
                  data-room={room.id}
                  className="absolute cursor-pointer group"
                  style={{ left: `${room.x}%`, top: `${room.y}%`, transform: 'translate(-50%, -50%)' }}
                  onClick={() => handleRoomClick(room)}
                  onDoubleClick={() => handleRoomNavigate(room)}
                  onMouseEnter={() => handleHotspotEnter(room)}
                  onMouseLeave={handleHotspotLeave}
                >
                  {/* Pulse ring */}
                  <div className="hotspot-ring absolute inset-0 w-10 h-10 -ml-5 -mt-5 rounded-full" style={{ border: '2px solid rgba(193, 127, 89, 0.5)', opacity: activeRoom === room.id ? 1 : 0 }} />
                  
                  {/* Main hotspot */}
                  <div className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${activeRoom === room.id ? 'scale-125' : 'scale-100 group-hover:scale-110'}`} style={{ background: activeRoom === room.id ? 'linear-gradient(135deg, #c17f59 0%, #a65d3f 100%)' : 'linear-gradient(135deg, rgba(20, 18, 16, 0.9) 0%, rgba(15, 13, 11, 0.95) 100%)', border: `2px solid ${activeRoom === room.id ? '#d4a574' : 'rgba(193, 127, 89, 0.5)'}`, boxShadow: activeRoom === room.id ? '0 0 25px rgba(193, 127, 89, 0.6), 0 0 50px rgba(193, 127, 89, 0.3)' : '0 4px 15px rgba(0, 0, 0, 0.4)' }}>
                    <div className={`w-2 h-2 rounded-full ${activeRoom === room.id ? 'bg-white' : 'bg-[#c17f59]'}`} />
                    {room.is360 && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#c17f59] flex items-center justify-center" style={{ fontSize: '6px', color: 'white', fontWeight: 'bold' }}>360</div>
                    )}
                  </div>

                  {/* Tooltip */}
                  <div className={`room-tooltip absolute top-full left-1/2 -translate-x-1/2 mt-3 px-4 py-3 rounded-xl whitespace-nowrap ${hoveredRoom === room.id ? 'visible' : ''}`} style={{ background: 'linear-gradient(145deg, rgba(20, 18, 16, 0.98) 0%, rgba(15, 13, 11, 0.99) 100%)', border: '1px solid rgba(193, 127, 89, 0.3)', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)', backdropFilter: 'blur(10px)', zIndex: 50 }}>
                    <p className="text-sm font-medium gradient-text" style={{ fontFamily: "'Cinzel', serif" }}>{room.name}</p>
                    <p className="text-xs mt-1" style={{ color: '#8b7355', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic' }}>{room.description}</p>
                    <p className="text-[10px] mt-2" style={{ color: '#6b5d50' }}>{room.sqft} sq.ft • Double-click to explore</p>
                  </div>
                </div>
              ))}

              {/* Compass */}
              <div ref={compassRef} className="absolute top-4 right-4 w-14 h-14 opacity-0">
                <svg viewBox="0 0 60 60" fill="none">
                  <circle cx="30" cy="30" r="28" fill="rgba(20, 18, 16, 0.9)" stroke="#c17f59" strokeWidth="1"/>
                  <circle cx="30" cy="30" r="22" fill="none" stroke="rgba(193, 127, 89, 0.3)" strokeWidth="0.5"/>
                  <g className="compass-needle">
                    <path d="M30,10 L34,30 L30,25 L26,30 Z" fill="#c17f59"/>
                    <path d="M30,50 L34,30 L30,35 L26,30 Z" fill="#6b5d50"/>
                  </g>
                  <text x="30" y="8" fontSize="8" fill="#d4a574" textAnchor="middle" fontWeight="bold">N</text>
                  <text x="30" y="57" fontSize="6" fill="#6b5d50" textAnchor="middle">S</text>
                  <text x="6" y="33" fontSize="6" fill="#6b5d50" textAnchor="middle">W</text>
                  <text x="54" y="33" fontSize="6" fill="#6b5d50" textAnchor="middle">E</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div ref={legendRef} className="absolute -right-4 top-1/2 -translate-y-1/2 translate-x-full hidden lg:flex flex-col gap-3 px-4 py-5 rounded-xl opacity-0" style={{ background: 'linear-gradient(145deg, rgba(20, 18, 16, 0.9) 0%, rgba(15, 13, 11, 0.95) 100%)', border: '1px solid rgba(193, 127, 89, 0.2)', backdropFilter: 'blur(10px)' }}>
            <p className="text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: '#8b7355', fontFamily: "'Marcellus', serif" }}>Legend</p>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ background: 'linear-gradient(135deg, #c17f59 0%, #a65d3f 100%)' }} />
              <span className="text-[10px]" style={{ color: '#a89880' }}>Living Space</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border border-dashed" style={{ borderColor: '#c17f59' }} />
              <span className="text-[10px]" style={{ color: '#a89880' }}>Outdoor</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#c17f59] flex items-center justify-center" style={{ fontSize: '5px', color: 'white' }}>360</div>
              <span className="text-[10px]" style={{ color: '#a89880' }}>360° View</span>
            </div>
          </div>

          {/* Stats Row */}
          <div className="flex justify-center gap-8 md:gap-16 mt-6">
            {[{ value: '4', label: 'Bedrooms' }, { value: '2,800', label: 'Sq. Ft.' }, { value: '3', label: 'Bathrooms' }, { value: '2', label: '360° Rooms' }].map((stat, i) => (
              <div key={i} ref={addToStats} className="text-center opacity-0">
                <div className="text-2xl md:text-3xl font-light gradient-text" style={{ fontFamily: "'Cinzel', serif" }}>{stat.value}</div>
                <div className="text-[9px] uppercase tracking-[0.2em] mt-1" style={{ fontFamily: "'Marcellus', serif", color: '#6b5d50' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 pb-6" style={{ zIndex: 20 }}>
        <div className="flex items-end justify-between">
          {/* Sound Controls */}
          <div ref={soundControlsRef} className="flex items-center gap-3 opacity-0">
            <button onClick={() => setIsMuted(!isMuted)} className="w-12 h-12 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 group" style={{ background: 'linear-gradient(135deg, rgba(20, 18, 16, 0.9) 0%, rgba(15, 13, 11, 0.95) 100%)', border: '1px solid rgba(193, 127, 89, 0.2)', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)' }}>
              {isMuted ? (
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 transition-colors group-hover:stroke-[#d4a574]" stroke="#c17f59" strokeWidth="1.5">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 transition-colors group-hover:stroke-[#d4a574]" stroke="#c17f59" strokeWidth="1.5">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
              )}
            </button>
            <span className="text-[10px] uppercase tracking-[0.2em] hidden md:block" style={{ fontFamily: "'Marcellus', serif", color: '#6b5d50' }}>{isMuted ? 'Unmute' : 'Sound'}</span>
          </div>

          {/* Room Carousel */}
          <div ref={carouselRef} className="flex items-center gap-3 md:gap-4 px-6 py-4 rounded-2xl overflow-x-auto max-w-[70vw] md:max-w-none opacity-0" style={{ background: 'linear-gradient(135deg, rgba(20, 18, 16, 0.95) 0%, rgba(15, 13, 11, 0.98) 100%)', backdropFilter: 'blur(20px)', boxShadow: '0 15px 50px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(193, 127, 89, 0.15)' }}>
            <div className="absolute inset-0 card-shine rounded-2xl" style={{ pointerEvents: 'none' }} />
            {rooms.map((room, index) => (
              <div
                key={room.id}
                ref={addToCarouselItems}
                onClick={() => handleRoomClick(room)}
                onDoubleClick={() => handleRoomNavigate(room)}
                onMouseEnter={() => handleCarouselItemEnter(index)}
                onMouseLeave={() => handleCarouselItemLeave(index)}
                className="carousel-item flex-shrink-0 cursor-pointer rounded-xl overflow-hidden relative"
                style={{ width: '120px', height: '80px', boxShadow: activeRoom === room.id ? '0 0 30px rgba(193, 127, 89, 0.5), inset 0 0 0 2px #c17f59' : '0 5px 20px rgba(0, 0, 0, 0.3)' }}
              >
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700" style={{ backgroundImage: `url(${room.image})`, transform: activeRoom === room.id ? 'scale(1.2)' : 'scale(1)', filter: activeRoom === room.id ? 'brightness(0.9)' : 'brightness(0.6)' }} />
                <div className="absolute inset-0 transition-all duration-300" style={{ background: activeRoom === room.id ? 'linear-gradient(to top, rgba(193, 127, 89, 0.8) 0%, rgba(193, 127, 89, 0.2) 50%, transparent 100%)' : 'linear-gradient(to top, rgba(10, 9, 8, 0.9) 0%, rgba(10, 9, 8, 0.4) 50%, transparent 100%)' }} />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-2.5">
                  {room.is360 && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(193, 127, 89, 0.9)', boxShadow: '0 0 10px rgba(193, 127, 89, 0.5)' }}>
                      <span className="text-[7px] font-bold text-white">360</span>
                    </div>
                  )}
                  <span className="text-[10px] md:text-[11px] font-medium text-center leading-tight" style={{ fontFamily: "'Marcellus', serif", color: activeRoom === room.id ? '#fff' : '#a89880', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>{room.id}</span>
                </div>
                {activeRoom === room.id && <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white shadow-lg" />}
              </div>
            ))}
          </div>

          {/* Placeholder for symmetry */}
          <div className="w-12 hidden md:block" />
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="fixed top-24 left-8 w-12 h-12 opacity-20" style={{ zIndex: 5, pointerEvents: 'none' }}>
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M0,48 L0,16 Q0,0 16,0 L48,0" stroke="#c17f59" strokeWidth="1" fill="none"/>
          <circle cx="6" cy="6" r="2" fill="#d4a574"/>
        </svg>
      </div>
      <div className="fixed top-24 right-8 w-12 h-12 opacity-20" style={{ zIndex: 5, pointerEvents: 'none' }}>
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M48,48 L48,16 Q48,0 32,0 L0,0" stroke="#c17f59" strokeWidth="1" fill="none"/>
          <circle cx="42" cy="6" r="2" fill="#d4a574"/>
        </svg>
      </div>
      <div className="fixed bottom-28 left-8 w-12 h-12 opacity-20" style={{ zIndex: 5, pointerEvents: 'none' }}>
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M0,0 L0,32 Q0,48 16,48 L48,48" stroke="#c17f59" strokeWidth="1" fill="none"/>
          <circle cx="6" cy="42" r="2" fill="#d4a574"/>
        </svg>
      </div>
      <div className="fixed bottom-28 right-8 w-12 h-12 opacity-20" style={{ zIndex: 5, pointerEvents: 'none' }}>
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M48,0 L48,32 Q48,48 32,48 L0,48" stroke="#c17f59" strokeWidth="1" fill="none"/>
          <circle cx="42" cy="42" r="2" fill="#d4a574"/>
        </svg>
      </div>

      {/* Bottom Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ zIndex: 15, pointerEvents: 'none' }}>
        <div className="h-full mx-8 md:mx-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(193, 127, 89, 0.3), transparent)' }} />
      </div>
    </div>
  );
};

export default FloorPlanPage;