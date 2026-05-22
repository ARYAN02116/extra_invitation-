import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ---------- Mouse Glow (follows cursor) ---------- */
function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.left = `${e.clientX}px`;
        ref.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="mouse-glow" />;
}

/* ---------- Confetti ---------- */
function Confetti({ count = 40 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 6 + Math.random() * 8,
        color: ["#F5E6C8", "#D4EDDA", "#EDE4FB", "#E0EEFB", "#7FB69F", "#FFECD9"][
          Math.floor(Math.random() * 6)
        ],
        size: 6 + Math.random() * 10,
        rotate: Math.random() * 360,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            background: p.color,
            width: p.size,
            height: p.size * 1.4,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
            borderRadius: Math.random() > 0.5 ? "2px" : "50%",
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Sparkles rising ---------- */
function Sparkles({ count = 60 }: { count?: number }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 8 + Math.random() * 10,
        size: 2 + Math.random() * 4,
        bottom: -20 - Math.random() * 100,
      })),
    [count]
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) => (
        <span
          key={d.id}
          className="sparkle"
          style={{
            left: `${d.left}%`,
            bottom: `${d.bottom}px`,
            width: d.size,
            height: d.size,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Reveal on scroll ---------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

/* ---------- Typing animation ---------- */
function TypingText({ text, speed = 70 }: { text: string; speed?: number }) {
  const [shown, setShown] = useState("");
  useEffect(() => {
    let i = 0;
    setShown("");
    const id = setInterval(() => {
      setShown(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return <span className="typing-cursor">{shown}</span>;
}

/* ==================== HERO ==================== */
function Hero({ onOpenDoor }: { onOpenDoor: () => void }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="light-rays" />
      <div className="fog" />
      <Sparkles count={70} />
      <Confetti count={30} />

      {/* Floating grad caps */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[12%] left-[8%] text-5xl md:text-7xl float-cap opacity-90">🎓</div>
        <div className="absolute top-[20%] right-[10%] text-4xl md:text-6xl float-slow opacity-80" style={{ animationDelay: "1.5s" }}>🎓</div>
        <div className="absolute bottom-[18%] left-[14%] text-4xl md:text-6xl float-slow opacity-80" style={{ animationDelay: "2.8s" }}>🎓</div>
        <div className="absolute bottom-[24%] right-[12%] text-5xl md:text-7xl float-cap opacity-90" style={{ animationDelay: "0.8s" }}>🎓</div>
        <div className="absolute top-[45%] left-[50%] text-3xl opacity-50 float-slow">✨</div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-quicksand text-sm md:text-base tracking-[0.4em] uppercase text-[#C9A961] mb-6 text-glow-gold font-semibold"
        >
          ✨ School of Computer Applications Presents ✨
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-cinzel font-black uppercase tracking-[0.12em] md:tracking-[0.18em] text-[#1a0a2e] text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-none"
          style={{
            textShadow:
              "0 2px 0 rgba(255,255,255,0.7), 0 4px 14px rgba(167,139,212,0.35), 0 0 40px rgba(201,169,97,0.25)",
          }}
        >
          Farewell<br />Bash 2026
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.4 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <span className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[#C9A961]" />
          <span className="font-playfair italic text-xl md:text-2xl text-[#6B5B7F]">Est. 2026</span>
          <span className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[#C9A961]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-8 font-cormorant italic text-xl md:text-3xl text-[#4A3868] text-glow-soft max-w-3xl mx-auto"
        >
          “Not just a farewell… it's a memory we will live forever.”
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.3 }}
          className="mt-14"
        >
          <button onClick={onOpenDoor} className="cta-btn">
            <span>🔥</span>
            <span>Open The Memory Door</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1, delay: 3 }}
          className="mt-20 text-xs tracking-[0.3em] uppercase text-[#6B5B7F] font-inter"
        >
          ↓ Scroll to Begin the Journey
        </motion.div>
      </div>
    </section>
  );
}

/* ==================== EVENT DETAILS ==================== */
function EventDetails() {
  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 opacity-60">
        <div className="fog" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="reveal text-center mb-14">
          <p className="font-quicksand text-xs md:text-sm tracking-[0.5em] uppercase text-[#C9A961] mb-4 font-semibold">
            ✦ The Moment Awaits ✦
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl heading-gradient text-glow-soft uppercase tracking-[0.08em]">
            Event Details
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="glass neon-border rounded-3xl p-8 md:p-14 float-slow"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              { icon: "📅", label: "Date", value: "25 / 05 / 2026", sub: "Monday" },
              { icon: "⏰", label: "Time", value: "1:00 PM", sub: "Onwards" },
              { icon: "📍", label: "Venue", value: "Auditorium", sub: "Block B, NIET, Plot 19" },
            ].map((item, i) => (
              <div key={i} className="text-center group cursor-default">
                <div className="text-5xl mb-4 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">
                  {item.icon}
                </div>
                <p className="font-quicksand text-xs tracking-[0.4em] uppercase text-[#C9A961] mb-2 font-semibold">
                  {item.label}
                </p>
                <p className="font-cinzel text-2xl md:text-3xl text-[#2D1B4E] text-glow-soft mb-1 uppercase tracking-wider">
                  {item.value}
                </p>
                <p className="font-inter text-sm text-[#6B5B7F]">{item.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#6B5B7F]/20 text-center">
            <p className="font-cormorant italic text-lg md:text-xl text-[#4A3868]">
              "A day to honor the journey, a moment to celebrate the bonds."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ==================== INVITATION (Envelope) ==================== */
function Invitation() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <div className="light-rays" />
      </div>
      <Sparkles count={40} />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="reveal text-center mb-14">
          <p className="font-quicksand text-xs md:text-sm tracking-[0.5em] uppercase text-[#C9A961] mb-4 font-semibold">
            ✦ An Invitation ✦
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl heading-gradient text-glow-soft uppercase tracking-[0.08em]">
            A Letter For You
          </h2>
          <p className="mt-6 font-cormorant italic text-xl md:text-2xl text-[#6B5B7F]">
            ✉️ A Special Invitation Awaits…
          </p>
        </div>

        {!opened ? (
          <div className="flex flex-col items-center">
            <div className="envelope-glow float-slow">
              <div className="envelope" onClick={() => setOpened(true)}>
                <div className="envelope-body" />
                <div className="envelope-flap" />
                <div className="envelope-seal">✦</div>
              </div>
            </div>
            <button
              onClick={() => setOpened(true)}
              className="cta-btn mt-14"
            >
              <span>🔥</span>
              <span>Open Invitation</span>
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Confetti count={50} />
            <div className="glass neon-border rounded-3xl p-8 md:p-14 relative overflow-hidden">
              {/* Decorative corner */}
              <div className="absolute top-4 left-4 text-2xl opacity-70 text-[#C9A961]">✦</div>
              <div className="absolute top-4 right-4 text-2xl opacity-70 text-[#C9A961]">✦</div>
              <div className="absolute bottom-4 left-4 text-2xl opacity-70 text-[#C9A961]">✦</div>
              <div className="absolute bottom-4 right-4 text-2xl opacity-70 text-[#C9A961]">✦</div>

              <div className="text-center">
                <p className="font-quicksand text-xs md:text-sm tracking-[0.5em] uppercase text-[#C9A961] mb-6 font-semibold">
                  ✉️ Welcome To
                </p>
                <h3 className="font-cinzel font-bold uppercase tracking-[0.12em] hero-title-gradient animate-pulse-glow text-3xl md:text-5xl lg:text-6xl mb-4">
                  Farewell Bash 2026
                </h3>
                <p className="font-cormorant italic text-xl md:text-2xl text-[#7FB69F] mb-10 text-glow-soft font-semibold">
                  "Every ending is a beautiful beginning."
                </p>

                <p className="font-nunito text-base md:text-lg text-[#4A3868] leading-relaxed max-w-2xl mx-auto mb-8">
                  Dear Students & Faculty,
                  <br /><br />
                  Let's celebrate the memories we've created, the friendships we've built, the laughter we've shared, and the success we've achieved — together.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10">
                  {[
                    { icon: "✨", text: "Memories That Stay" },
                    { icon: "💞", text: "Friendships Forever" },
                    { icon: "🌟", text: "Moments To Remember" },
                    { icon: "🚀", text: "New Journeys Ahead" },
                  ].map((v, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                      className="glass rounded-2xl p-4 flex items-center gap-3"
                    >
                      <span className="text-2xl">{v.icon}</span>
                      <span className="font-quicksand text-sm md:text-base text-[#4A3868] font-medium">{v.text}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 text-center mb-10">
                  <div>
                    <p className="font-quicksand text-[10px] tracking-[0.4em] uppercase text-[#C9A961] mb-1 font-semibold">Date</p>
                    <p className="font-cinzel text-lg text-[#2D1B4E]">📅 25/05/2026</p>
                  </div>
                  <div className="w-px h-10 bg-[#6B5B7F]/20 hidden md:block" />
                  <div>
                    <p className="font-quicksand text-[10px] tracking-[0.4em] uppercase text-[#C9A961] mb-1 font-semibold">Time</p>
                    <p className="font-cinzel text-lg text-[#2D1B4E]">⏰ 1:00 PM</p>
                  </div>
                  <div className="w-px h-10 bg-[#6B5B7F]/20 hidden md:block" />
                  <div>
                    <p className="font-quicksand text-[10px] tracking-[0.4em] uppercase text-[#C9A961] mb-1 font-semibold">Venue</p>
                    <p className="font-cinzel text-lg text-[#2D1B4E]">📍 Auditorium, Block B</p>
                  </div>
                </div>

                <p className="font-quicksand text-xs tracking-[0.3em] uppercase text-[#6B5B7F] mb-2">
                  Invited By
                </p>
                <p className="font-playfair italic text-xl md:text-2xl text-[#C9A961] mb-8 text-glow-gold font-semibold">
                  School of Computer Applications
                </p>

                <button className="cta-btn">
                  <span>🔥</span>
                  <span>Join Celebration</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* ==================== PORTALS (with flip) ==================== */
function Portals() {
  const [flipped, setFlipped] = useState<number | null>(null);

  const cards = [
    {
      icon: "🎓",
      title: "Senior",
      tag: "The Honored Souls",
      quote: "One last memory… one last celebration.",
      gradient: "from-[#C9A961] via-[#7FB69F] to-[#A78BD4]",
      emoji: "👑",
      roleLine: "The Stars of the Evening",
      backAccent: "#C9A961",
      details: [
        { label: "Arrival", value: "1:00 PM", icon: "⏰" },
        { label: "Seating", value: "Front Row VIP", icon: "💺" },
        { label: "Dress Code", value: "Traditional / Formal", icon: "👔" },
        { label: "Keepsake", value: "Momento & Sash", icon: "🎁" },
      ],
      note: "Not just seniors, but the creators of memories — this farewell is a tribute to your journey.",
    },
    {
      icon: "🎉",
      title: "Junior",
      tag: "The Rising Stars",
      quote: "Energy, joy, and future memories.",
      gradient: "from-[#A78BD4] via-[#7BA8D4] to-[#7FB69F]",
      emoji: "⚡",
      roleLine: "The Heart of Celebration",
      backAccent: "#A78BD4",
      details: [
        { label: "Arrival", value: "1:00 PM", icon: "⏰" },
        { label: "Seating", value: "Main Hall", icon: "💺" },
        { label: "Dress Code", value: "Smart / Party Wear", icon: "🎭" },
        { label: "Bring", value: "Your Energy!", icon: "⚡" },
      ],
      note: "A farewell is not the end, it’s the start of a memory we all create together — let’s celebrate it in style!",
    },
    {
      icon: "🌸",
      title: "Faculty",
      tag: "The Guiding Lights",
      quote: "Guiding lights of our journey.",
      gradient: "from-[#FFB997] via-[#C9A961] to-[#7FB69F]",
      emoji: "🕊",
      roleLine: "Wisdom That Shaped Us",
      backAccent: "#7FB69F",
      details: [
        { label: "Arrival", value: "1:00 PM", icon: "⏰" },
        { label: "Seating", value: "Reserved Dais", icon: "💺" },
        { label: "Dress Code", value: "Formal / Elegant", icon: "🎓" },
        { label: "Token", value: "Memento of Thanks", icon: "🎁" },
      ],
      note: "Not just teachers, but the architects of our journey — your presence will turn this farewell into a memory forever.",
    },
  ];

  const toggle = (i: number) => setFlipped(flipped === i ? null : i);

  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 opacity-50">
        <div className="fog" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="reveal text-center mb-16">
          <p className="font-quicksand text-xs md:text-sm tracking-[0.5em] uppercase text-[#C9A961] mb-4 font-semibold">
            ✦ Choose Your Portal ✦
          </p>
          <h2 className="font-playfair text-4xl md:text-6xl heading-gradient text-glow-soft uppercase tracking-[0.08em]">
            Invitation Portals
          </h2>
          <p className="mt-6 font-cormorant italic text-lg md:text-xl text-[#6B5B7F] max-w-2xl mx-auto">
            Tap a card to flip & reveal your event details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`flip-card ${flipped === i ? "flipped" : ""}`}
              onClick={() => toggle(i)}
            >
              <div className="flip-inner">
                {/* ====== FRONT ====== */}
                <div className="flip-face flip-front glass-portal neon-border p-8 flex flex-col">
                  {/* Particle orbs */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
                    <div
                      className="absolute w-24 h-24 rounded-full opacity-40 blur-2xl float-slow"
                      style={{ background: "radial-gradient(circle, #F5E6C8, transparent)", top: "10%", left: "-5%" }}
                    />
                    <div
                      className="absolute w-28 h-28 rounded-full opacity-40 blur-2xl float-cap"
                      style={{ background: "radial-gradient(circle, #EDE4FB, transparent)", bottom: "5%", right: "-10%", animationDelay: "1s" }}
                    />
                  </div>

                  <div className="relative z-10 text-center flex-1 flex flex-col justify-center">
                    <div className="text-6xl md:text-7xl mb-4 float-cap">{c.icon}</div>
                    <p className="font-quicksand text-[10px] tracking-[0.5em] uppercase text-[#C9A961] mb-2 font-semibold">
                      {c.tag}
                    </p>
                    <h3
                      className={`font-cinzel font-bold uppercase tracking-[0.15em] text-3xl md:text-4xl bg-gradient-to-br ${c.gradient} bg-clip-text text-transparent mb-4`}
                    >
                      {c.title}
                    </h3>
                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#C9A961] to-transparent mx-auto mb-5" />
                    <p className="font-cormorant italic text-lg text-[#4A3868] mb-8 leading-relaxed px-2">
                      "{c.quote}"
                    </p>
                    <div className="flex justify-center">
                      <span className="cta-btn text-sm !py-3 !px-6 pointer-events-none">
                        <span>{c.emoji}</span>
                        <span>Tap to Flip</span>
                      </span>
                    </div>
                  </div>

                  {/* Flip hint */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flip-hint">
                    <span className="font-inter text-[10px] tracking-[0.3em] uppercase text-[#6B5B7F] flex items-center gap-1">
                      <span>↻</span> Flip
                    </span>
                  </div>
                </div>

                {/* ====== BACK ====== */}
                <div className="flip-face flip-back glass-portal neon-border p-6 md:p-8 flex flex-col">
                  {/* Decorative corner */}
                  <div className="absolute top-3 left-3 text-xl opacity-60 text-[#C9A961]">✦</div>
                  <div className="absolute top-3 right-3 text-xl opacity-60 text-[#C9A961]">✦</div>

                  {/* Header */}
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-1">{c.icon}</div>
                    <p
                      className="font-cinzel text-2xl font-bold uppercase tracking-[0.15em] bg-clip-text text-transparent mb-1"
                      style={{
                        backgroundImage: `linear-gradient(135deg, ${c.backAccent}, #A78BD4)`,
                        WebkitBackgroundClip: "text",
                      }}
                    >
                      {c.title}
                    </p>
                    <p className="font-quicksand text-[10px] tracking-[0.4em] uppercase text-[#6B5B7F]">
                      {c.roleLine}
                    </p>
                    <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C9A961] to-transparent mx-auto mt-3" />
                  </div>

                  {/* Event detail heading */}
                  <p className="text-center font-playfair italic text-sm text-[#4A3868] mb-3">
                    ✦ Your Event Details ✦
                  </p>

                  {/* Detail rows */}
                  <div className="glass rounded-2xl p-4 mb-3 flex-1">
                    {c.details.map((d, idx) => (
                      <div key={idx} className="detail-row">
                        <span className="flex items-center gap-2 text-[#6B5B7F] font-quicksand text-xs tracking-wider uppercase">
                          <span className="text-base">{d.icon}</span>
                          {d.label}
                        </span>
                        <span className="font-cinzel text-sm text-[#2D1B4E] font-semibold">
                          {d.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Personal note */}
                  <div className="text-center">
                    <p className="font-cormorant italic text-sm text-[#4A3868] leading-relaxed mb-3">
                      “{c.note}”
                    </p>
                    <p className="font-inter text-[10px] tracking-[0.3em] uppercase text-[#6B5B7F] flex items-center justify-center gap-1">
                      <span>↻</span> Tap to flip back
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================== GUIDELINES ==================== */
function Guidelines() {
  const items = [
    { icon: "🪪", title: "Carry ID Card", desc: "Bring your valid college ID for entry." },
    { icon: "👔", title: "Dress Neatly", desc: "Smart casuals or traditional attire welcome." },
    { icon: "🤝", title: "Celebrate Respectfully", desc: "Cherish the moment with grace and warmth." },
  ];
  return (
    <section className="relative py-20 md:py-28 px-6 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="reveal text-center mb-12">
          <p className="font-quicksand text-xs md:text-sm tracking-[0.5em] uppercase text-[#C9A961] mb-4 font-semibold">
            ✦ Please Note ✦
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl heading-gradient text-glow-soft uppercase tracking-[0.08em]">
            Important Guidelines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="glass rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-500"
            >
              <div className="text-4xl mb-3">{it.icon}</div>
              <h4 className="font-cinzel text-lg uppercase tracking-wider text-[#C9A961] mb-2 font-semibold">
                {it.title}
              </h4>
              <p className="font-inter text-sm text-[#4A3868] leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================== FOOTER ==================== */
function Footer() {
  return (
    <footer className="relative py-20 px-6 overflow-hidden border-t border-[#6B5B7F]/20 mt-12">
      <div className="absolute inset-0 opacity-40">
        <div className="light-rays" />
      </div>
      <Sparkles count={20} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="font-cormorant italic text-2xl md:text-4xl text-[#4A3868] mb-8 text-glow-soft leading-relaxed font-semibold">
          "Some journeys end…<br />but memories stay forever."
        </p>

        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#C9A961]" />
          <span className="text-2xl">🌙</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#C9A961]" />
        </div>

        <p className="font-cinzel uppercase tracking-[0.3em] text-sm text-[#C9A961] mb-2 font-semibold">
          School of Computer Applications
        </p>
        <p className="font-inter text-xs text-[#6B5B7F] mb-8">
          A celebration crafted with love.
        </p>

        <div className="inline-block glass rounded-full px-6 py-3">
          <p className="font-nunito text-sm text-[#4A3868]">
            Created by <span className="font-cinzel text-[#C9A961] font-semibold">Aryan Raj (mca)</span> <span className="text-red-500">❤️</span>
          </p>
        </div>

        <p className="mt-8 font-quicksand text-sm md:text-base text-[#4A3868] min-h-[1.5em]">
          <TypingText text="Made with emotions, memories, and endless smiles…" speed={55} />
        </p>

        <p className="mt-10 font-inter text-[10px] tracking-[0.4em] uppercase text-[#6B5B7F]/70">
          © 2026 · Farewell Bash · All Memories Reserved
        </p>
      </div>
    </footer>
  );
}

/* ==================== MAIN APP ==================== */
export default function App() {
  useReveal();
  const [showDoorModal, setShowDoorModal] = useState(false);

  const scrollToInvitation = () => {
    setShowDoorModal(true);
    setTimeout(() => {
      document.getElementById("invitation")?.scrollIntoView({ behavior: "smooth" });
    }, 400);
    setTimeout(() => setShowDoorModal(false), 1600);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Ambient background orbs - soft light pastels */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-40 float-slow"
          style={{ background: "#EDE4FB", top: "10%", left: "-10%" }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-40 float-cap"
          style={{ background: "#D4EDDA", bottom: "5%", right: "-8%" }}
        />
        <div
          className="absolute w-[350px] h-[350px] rounded-full blur-[120px] opacity-30 float-slow"
          style={{ background: "#F5E6C8", top: "50%", left: "40%", animationDelay: "2s" }}
        />
        <div
          className="absolute w-[450px] h-[450px] rounded-full blur-[140px] opacity-35 float-cap"
          style={{ background: "#E0EEFB", top: "70%", left: "5%", animationDelay: "3s" }}
        />
      </div>

      <MouseGlow />

      {/* Door transition overlay */}
      <AnimatePresence>
        {showDoorModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center bg-[#FDF8F3]/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <div className="text-7xl mb-4">✨</div>
              <p className="font-cinzel text-3xl md:text-5xl hero-title-gradient uppercase tracking-[0.2em] animate-pulse-glow">
                Welcome
              </p>
              <p className="font-cormorant italic text-xl text-[#6B5B7F] mt-4">
                The memory door opens…
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Hero onOpenDoor={scrollToInvitation} />
      <EventDetails />
      <div id="invitation">
        <Invitation />
      </div>
      <Portals />
      <Guidelines />
      <Footer />
    </div>
  );
}
