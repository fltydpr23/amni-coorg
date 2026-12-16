import React, { useState, useEffect, useRef } from 'react';

// Hairline SVG icons (1.2px stroke matched to site's fine 1px–1.5px linework)
const InstagramIcon = ({ size = 12.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

const MailIcon = ({ size = 12.5 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="M3.5 6.25L12 12.5l8.5-6.25" />
  </svg>
);

const GrainOverlay = () => <div className="grain" />;

const sections = [
  {
    id: 'intro',
    image: '/pictures/bridge-to-home.jpg',
    type: 'hero-empty', // Just the image
  },
  {
    id: 'hero-text',
    image: '/pictures/bridge-to-home.jpg', // Same image, but we will make it feel continuous
    type: 'hero-text',
  },
  {
    id: 'story',
    image: '/pictures/creek-with-hammock.jpg',
    type: 'story',
    label: 'Origin',
    title: 'Of Ammini\n& Resilience',
    body: 'Tucked away in a corner of Coorg, Amni is a sanctuary of quiet resilience. What you see today — the waterfalls, the fruit trees, the dark creek — was once considered too remote, too harsh. Our grandparents stayed. They built it stone by stone, season by season. And slowly, the land softened.',
  },
  {
    id: 'vibe',
    image: '/pictures/chairs-table-sunlit-in-nature.jpg',
    type: 'image-only',
  },
  {
    id: 'accommodation',
    image: '/pictures/hall-sunlit-couch-four-chairs-center-table.jpg',
    type: 'feature',
    label: 'The Cottage',
    title: 'A Private\nDwelling',
    body: 'Two well-appointed rooms sleeping up to five. Your private verandahs offer uninterrupted views of the rolling estate. A stone fireplace at the centre of the living room. No televisions — ensuring you truly disconnect from the world.',
    align: 'right',
  },
  {
    id: 'cottage-exterior',
    image: '/pictures/amni-cottage.jpg',
    type: 'image-only',
  },
  {
    id: 'dining',
    image: '/pictures/dining-open-window-sunlit.jpg',
    type: 'feature',
    label: 'Dining',
    title: 'Homestyle,\nCoorg Flavour',
    body: 'All meals are served at our home, just a two-minute walk from the cottage. Simple, wholesome cuisine using locally sourced ingredients. Traditional Coorg flavours meet the warmth of a shared table.',
    align: 'right',
  },
  {
    id: 'fireplace',
    image: '/pictures/fireplace-with-chairs.jpg',
    type: 'feature',
    label: 'Evenings',
    title: 'Amber Hours',
    body: 'When the forest dims and the mist rolls in, the fireplace becomes the heart of the cottage. The ornate chairs, the soft crackle, the silence beyond — a rare peace that defines the Amni experience.',
    align: 'left',
  },
  {
    id: 'bonfire',
    image: '/pictures/bonfire-lawn-chairs-couch.jpg',
    type: 'image-only',
  },
  {
    id: 'details',
    image: '/pictures/fountain-creek-water.jpg',
    type: 'grid',
    label: 'The Details',
    title: 'Bespoke\nSanctuary',
    items: [
      { label: 'Exclusivity', value: 'One group at a time' },
      { label: 'Setting', value: 'Immersed in Nature' },
      { label: 'Breakfast', value: 'Artisanal Coorg Style' },
      { label: 'Wildlife', value: '50+ Species of Birds' },
      { label: 'Trails', value: 'Mapped Private Paths' },
      { label: 'Peace', value: 'Total Digital Detox' }
    ]
  },
  {
    id: 'contact',
    image: '/pictures/amni-starry.avif',
    type: 'contact',
  },
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const audioRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: containerRef.current,
      threshold: 0.5,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-index'));
          setCurrent(index);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const handleEnter = (withAudio) => {
    setEntered(true);
    
    if (withAudio && audioRef.current) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          setIsPlaying(true);
          // Smooth fade in
          let vol = 0;
          const interval = setInterval(() => {
            if (audioRef.current && vol < 0.4) { // Max volume 0.4 for subtlety
              vol += 0.02;
              audioRef.current.volume = Math.min(vol, 0.4);
            } else {
              clearInterval(interval);
            }
          }, 100);
        }).catch(err => {
          console.log("Audio play blocked or failed:", err);
        });
      }
    }
  };

  const scrollTo = (i) => {
    containerRef.current?.scrollTo({ top: i * window.innerHeight, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', overflow: 'hidden', background: '#0c0b09', fontFamily: "'Outfit', sans-serif" }}>
      <GrainOverlay />
      
      {/* Hidden Audio Tag for better browser compatibility */}
      <audio ref={audioRef} src="/sfx/amni-ambience-loop.mp3" loop preload="auto" style={{ display: 'none' }} />

      
      {/* ── Persistent Waveform Button ─────────────────────── */}
      {!isMobile && (
        <button
        onClick={() => {
          if (audioRef.current) {
            if (isPlaying) {
              audioRef.current.pause();
              setIsPlaying(false);
            } else {
              audioRef.current.play();
              audioRef.current.volume = 0.4;
              setIsPlaying(true);
            }
          }
        }}
        style={{
          position: 'fixed',
          zIndex: 1001,
          bottom: '40px',
          left: '40px',
          background: 'none',
          border: 'none',
          color: '#e8dece',
          padding: '20px',
          cursor: 'pointer',
          opacity: entered ? 0.6 : 0,
          pointerEvents: entered ? 'all' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          transform: 'scale(0.8)',
          transition: 'opacity 0.8s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = 1 }}
        onMouseLeave={e => { e.currentTarget.style.opacity = 0.6 }}
        aria-label="Toggle Audio"
      >
        {[0, 0.2, 0.4, 0.1].map((delay, i) => (
          <div
            key={i}
            style={{
              width: '1.5px',
              height: isPlaying ? '18px' : '10px',
              backgroundColor: 'currentColor',
              animation: isPlaying ? `pulse-height 1.5s ease-in-out ${delay}s infinite` : 'none',
              transformOrigin: 'center',
              transition: 'height 0.3s ease'
            }}
          />
        ))}
      </button>
      )}

      {/* ── Persistent "As seen on" Logos ─────────────────────── */}
      {!isMobile && (
        <div style={{
          position: 'fixed',
          zIndex: 50,
          bottom: 'clamp(24px, 4vw, 40px)',
          right: 'clamp(24px, 4vw, 40px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '10px',
          opacity: current === sections.length - 1 ? 0.6 : 0,
          pointerEvents: current === sections.length - 1 ? 'all' : 'none',
          transition: 'opacity 0.8s ease',
        }}
        onMouseEnter={e => { if (current === sections.length - 1) e.currentTarget.style.opacity = 1 }}
        onMouseLeave={e => { if (current === sections.length - 1) e.currentTarget.style.opacity = 0.6 }}
        >
          <p style={{ 
            fontSize: 8, 
            letterSpacing: '0.3em', 
            color: '#e8dece', 
            margin: 0, 
            textTransform: 'uppercase',
            opacity: 0.7
          }}>
            As seen on
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <img src="/logos/conde-nast.png" alt="Conde Nast" style={{ height: 'clamp(32px, 5vw, 44px)', filter: 'brightness(0) invert(1)' }} />
            <img src="/logos/Traveller-logo-1.png" alt="Outlook Traveller" style={{ height: 'clamp(14px, 2.5vw, 20px)', filter: 'brightness(0) invert(1)' }} />
          </div>
        </div>
      )}

      {/* ── Gated "Ritual" Intro Overlay ─────────────────────── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(12, 11, 9, 0.85)',
        backdropFilter: 'blur(4px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: entered ? 0 : 1,
        pointerEvents: entered ? 'none' : 'all',
        transition: 'opacity 3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(16px, 4vw, 28px)', color: '#f5f0e8', textAlign: 'center', whiteSpace: 'nowrap', fontStyle: 'italic', margin: 0 }}>
            Amni is best experienced with sound.
          </p>
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '10px' }}>
            <button
              onClick={() => handleEnter(true)}
              style={{
                background: 'transparent', border: 'none',
                color: 'rgba(245, 240, 232, 0.75)', padding: '16px 12px', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.8s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'rgba(245, 240, 232, 1)';
                e.currentTarget.style.textShadow = '0 0 16px rgba(245, 240, 232, 0.6), 0 0 32px rgba(245, 240, 232, 0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'rgba(245, 240, 232, 0.75)';
                e.currentTarget.style.textShadow = 'none';
              }}
            >
              Proceed with audio
            </button>
            <button
              onClick={() => handleEnter(false)}
              style={{
                background: 'transparent', border: 'none',
                color: 'rgba(160, 144, 128, 0.6)', padding: '16px 12px', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.8s ease',
              }}
              onMouseEnter={e => { 
                e.currentTarget.style.color = 'rgba(245, 240, 232, 1)';
                e.currentTarget.style.textShadow = '0 0 16px rgba(245, 240, 232, 0.4), 0 0 32px rgba(245, 240, 232, 0.2)';
              }}
              onMouseLeave={e => { 
                e.currentTarget.style.color = 'rgba(160, 144, 128, 0.6)';
                e.currentTarget.style.textShadow = 'none';
              }}
            >
              Enter silently
            </button>
          </div>
        </div>
      </div>

      {/* ── Fixed Nav ───────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: 'clamp(20px, 4vw, 40px)',
        background: menuOpen ? 'rgba(12,11,9,0.98)' : 'transparent',
        transition: 'background 0.6s ease',
      }}>
        <button 
          onClick={() => scrollTo(0)} 
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <img src="/logo-hills.svg" alt="Amni" style={{ height: 'clamp(28px, 4vw, 36px)', filter: 'invert(1)', opacity: 0.9 }} />
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f5f0e8', padding: '4px 8px' }}
        >
          {menuOpen
            ? <span style={{ fontSize: 11, letterSpacing: '0.25em', color: '#a09080' }}>CLOSE</span>
            : <span style={{ fontSize: 11, letterSpacing: '0.25em' }}>MENU</span>
          }
        </button>
      </nav>

      {/* ── Invitation Pills (Floating Dual CTA) ────────── */}
      <div
        className={`cta-pill-dock${current === sections.length - 1 ? ' is-visible' : ''}`}
        inert={current !== sections.length - 1}
      >
        <div className="luxury-pill-slot">
          <a
            href="https://ig.me/m/amni.coorg"
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-pill"
          >
            <span className="luxury-pill__icon">
              <InstagramIcon />
            </span>
            <span className="luxury-pill__label luxury-pill__label--desktop">Request via Instagram</span>
            <span className="luxury-pill__label luxury-pill__label--mobile">Request via IG</span>
          </a>
        </div>
        <div className="luxury-pill-slot">
          <a
            href="mailto:amni.coorg@gmail.com?subject=Requesting%20an%20Invitation%20to%20Amni"
            className="luxury-pill"
          >
            <span className="luxury-pill__icon">
              <MailIcon />
            </span>
            <span className="luxury-pill__label">Request via Email</span>
          </a>
        </div>
      </div>

      {/* ── Fullscreen Menu Overlay ───────────────────── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 99,
        background: '#0c0b09',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
        transition: 'opacity 0.5s ease',
        gap: '4px',
      }}>
        {[
          { label: 'Arrive', index: 0 },
          { label: 'Story', index: 2 },
          { label: 'Sanctuary', index: 8 },
          { label: 'Enquire', index: 9 }
        ].map((item, i) => (
          <button
            key={i}
            onClick={() => scrollTo(item.index)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(24px, 5vw, 40px)',
              fontStyle: 'normal',
              color: '#5c5245',
              transition: 'all 0.4s ease',
              padding: '8px 0',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = '#c8b89a';
              e.currentTarget.style.fontStyle = 'italic';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = '#5c5245';
              e.currentTarget.style.fontStyle = 'normal';
            }}
          >
            {item.label}
          </button>
        ))}

        {isMobile && (
          <button
            onClick={() => {
              if (audioRef.current) {
                if (isPlaying) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                } else {
                  audioRef.current.play();
                  audioRef.current.volume = 0.4;
                  setIsPlaying(true);
                }
              }
            }}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(16px, 4vw, 24px)',
              fontStyle: 'italic',
              color: '#a09080',
              marginTop: '40px',
              transition: 'all 0.4s ease',
            }}
          >
            Sound {isPlaying ? 'On' : 'Off'}
          </button>
        )}

        {isMobile && (
          <div style={{
            position: 'absolute',
            bottom: '40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
            opacity: 0.7
          }}>
            <p style={{ 
              fontSize: 8, 
              letterSpacing: '0.3em', 
              color: '#e8dece', 
              margin: 0, 
              textTransform: 'uppercase',
            }}>
              As seen on
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              <img src="/logos/conde-nast.png" alt="Conde Nast" style={{ height: '34px', filter: 'brightness(0) invert(1)' }} />
              <img src="/logos/Traveller-logo-1.png" alt="Outlook Traveller" style={{ height: '16px', filter: 'brightness(0) invert(1)' }} />
            </div>
          </div>
        )}
      </div>

      {/* ── Shared Sticky Video for Hero ─────────────── */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 1,
        opacity: current <= 1 ? 1 : 0,
        pointerEvents: 'none',
        transition: 'opacity 1s ease',
      }}>
        <video 
          key={isMobile ? 'mobile' : 'desktop'}
          src={isMobile ? "/videos/amni-mobile-1.mp4" : "/videos/amni-video-1.mp4"} 
          autoPlay 
          loop 
          muted 
          playsInline 
          style={{ 
            width: '100%', height: '100%', objectFit: 'cover',
            transform: `scale(${1 + (current * 0.05)})`,
            transition: 'transform 3s cubic-bezier(0.16, 1, 0.3, 1)',
          }} 
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to top, rgba(12,11,9,${0.6 + (current * 0.3)}) 0%, transparent 80%)`,
          transition: 'background 1s ease',
        }} />
      </div>

      {/* ── Scroll Container ─────────────────────────── */}
      <div
        ref={containerRef}
        style={{
          height: '100vh', width: '100vw', overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          position: 'relative', zIndex: 2,
        }}
        className="hide-scrollbar"
      >
        {sections.map((sec, i) => (
          <SlideSection 
            key={sec.id} 
            sec={sec} 
            index={i}
            isActive={current === i} 
            isMobile={isMobile}
            onScrollNext={() => scrollTo(i + 1)} 
            setRef={(el) => (sectionRefs.current[i] = el)}
          />
        ))}
      </div>
    </div>
  );
}

function SlideSection({ sec, index, isActive, isMobile, onScrollNext, setRef }) {
  // If it's the hero parts, we handle the image separately via the fixed container
  const isHeroPart = sec.type === 'hero-empty' || sec.type === 'hero-text';

  return (
    <section 
      ref={setRef}
      data-index={index}
      style={{
        height: '100vh', width: '100%',
        scrollSnapAlign: 'start', scrollSnapStop: 'always',
        position: 'relative', overflow: 'hidden',
        display: 'flex', alignItems: 'center',
      }}
    >
      {/* Background Image (only for non-hero parts) */}
      {!isHeroPart && (
        <div style={{
          position: 'absolute', inset: 0,
          transform: isActive ? 'scale(1)' : 'scale(1.05)',
          transition: 'transform 3s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: 1
        }}>
          <img src={sec.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(12,11,9,0.4)',
          }} />
        </div>
      )}

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        width: '100%', maxWidth: 1200, margin: '0 auto', padding: '0 clamp(20px, 8vw, 60px)',
        opacity: isActive ? 1 : 0,
        transform: isActive ? 'translateY(0)' : 'translateY(60px)',
        transition: 'opacity 1.5s ease 0.3s, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
      }}>
        
        {sec.type === 'hero-text' && (
          <div style={{ textAlign: 'left', marginTop: '10vh' }}>
            <p style={{ fontSize: 9, letterSpacing: '0.4em', color: '#c8b89a', marginBottom: 20 }}>COORG, KARNATAKA</p>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(44px, 10vw, 130px)',
              fontWeight: 400, lineHeight: 0.85, color: '#f5f0e8', margin: 0
            }}>
              Sanctuary<br />
              <em style={{ fontStyle: 'italic', color: '#c8b89a' }}>Shaped by Time</em>
            </h1>
            <p style={{ fontSize: 14, color: '#a09080', letterSpacing: '0.1em', marginTop: 32, maxWidth: 300 }}>
              Held by nature, defined by silence.
            </p>
          </div>
        )}

        {(sec.type === 'story' || sec.type === 'feature') && (
          <div style={{ 
            maxWidth: 540, 
            marginLeft: sec.align === 'right' ? 'auto' : 0,
            textAlign: isMobile ? 'left' : (sec.align === 'right' ? 'right' : 'left')
          }}>
            <p style={{ fontSize: 9, letterSpacing: '0.5em', color: '#c8b89a', marginBottom: 20, textTransform: 'uppercase' }}>{sec.label}</p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 5.5vw, 76px)',
              fontWeight: 400, lineHeight: 1, color: '#f5f0e8', margin: '0 0 28px 0',
              whiteSpace: 'pre-line'
            }}>{sec.title}</h2>
            <p style={{ 
              fontSize: 'clamp(15px, 1.6vw, 18px)', 
              lineHeight: 1.85, 
              color: '#e8dece', 
              fontWeight: 300,
              textShadow: '0 2px 12px rgba(0,0,0,0.6)'
            }}>{sec.body}</p>
          </div>
        )}

        {sec.type === 'pullquote' && (
          <div style={{ textAlign: 'center', maxWidth: 900, margin: '0 auto' }}>
            <blockquote style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(22px, 3.5vw, 52px)',
              fontWeight: 400, fontStyle: 'italic', color: '#e8dece', lineHeight: 1.4
            }}>
              "{sec.quote}"
            </blockquote>
          </div>
        )}

        {sec.type === 'grid' && (
          <div style={{ 
            maxWidth: 1000, 
            margin: isMobile ? '0' : '0 auto', 
            textAlign: isMobile ? 'left' : 'center' 
          }}>
            <p style={{ fontSize: 9, letterSpacing: '0.5em', color: '#c8b89a', marginBottom: 20, textTransform: 'uppercase' }}>{sec.label}</p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px, 5.5vw, 76px)',
              fontWeight: 400, lineHeight: 1, color: '#f5f0e8', margin: '0 0 48px 0',
              whiteSpace: 'pre-line'
            }}>{sec.title}</h2>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', 
              gap: 'clamp(24px, 4vw, 48px) clamp(30px, 6vw, 80px)' 
            }}>
              {sec.items.map((item, idx) => (
                <div key={idx} style={{ textAlign: isMobile ? 'left' : 'center' }}>
                  <p style={{ fontSize: 9, letterSpacing: '0.2em', color: '#a09080', marginBottom: 6, textTransform: 'uppercase' }}>{item.label}</p>
                  <p style={{ fontSize: 'clamp(14px, 1.2vw, 16px)', color: '#c8b89a', fontWeight: 300 }}>{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {sec.type === 'contact' && (
          <div style={{ textAlign: 'left', width: '100%' }}>
            <p style={{ fontSize: 9, letterSpacing: '0.5em', color: '#c8b89a', marginBottom: isMobile ? 14 : 20 }}>ENQUIRE</p>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(40px, 8vw, 100px)',
              fontWeight: 400, lineHeight: 0.9, color: '#f5f0e8', margin: isMobile ? '0 0 28px 0' : '0 0 40px 0'
            }}>Return to<br /><em style={{ fontStyle: 'italic', color: '#c8b89a' }}>the Rhythm</em></h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: isMobile ? '20px' : '32px',
              marginBottom: isMobile ? 104 : 60
            }}>
              <ContactLink label="Email" value="amni.coorg@gmail.com" href="mailto:amni.coorg@gmail.com?subject=Requesting%20an%20Invitation%20to%20Amni" />
              <ContactLink label="Phone" value="+91 89215 69235" href="tel:+918921569235" />
              <ContactLink label="Instagram" value="@amni.coorg" href="https://www.instagram.com/amni.coorg/" />
            </div>
            
          </div>
        )}
      </div>

      {/* Down Arrow for First Slide only */}
      {sec.type === 'hero-empty' && (
        <div 
          onClick={onScrollNext}
          style={{ 
            position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', 
            cursor: 'pointer', zIndex: 20, opacity: 0.5 
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f5f0e8" strokeWidth="1">
            <polyline points="7 13 12 18 17 13"></polyline>
            <polyline points="7 6 12 11 17 6"></polyline>
          </svg>
        </div>
      )}

      {sec.type === 'contact' && (
        <div style={{
          position: 'absolute',
          bottom: 'clamp(16px, 2vw, 24px)',
          left: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          zIndex: 10,
          opacity: isActive ? 1 : 0,
          transform: isActive ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s'
        }}>
          <img src="/logo-full.svg" alt="Amni" style={{ height: 20, filter: 'invert(1)', opacity: 0.2 }} />
          <p style={{ fontSize: 9, letterSpacing: '0.3em', color: '#5a4e44', margin: 0 }}>© {new Date().getFullYear()} AMNI, COORG</p>
        </div>
      )}
    </section>
  );
}

function ContactLink({ label, value, href }) {
  const content = (
    <div>
      <p style={{ fontSize: 9, letterSpacing: '0.3em', color: '#c8b89a', marginBottom: 8, textTransform: 'uppercase' }}>{label}</p>
      <p style={{ fontSize: 'clamp(14px, 1.5vw, 17px)', color: '#f5f0e8', fontWeight: 300 }}>{value}</p>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
        {content}
      </a>
    );
  }

  return content;
}
