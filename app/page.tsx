"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Heart,
  Sparkles,
  Music,
  Volume2,
  VolumeX,
  Mail,
  ChevronDown,
  Check,
  Play,
  Pause,
  ArrowRight,
  Lock,
  Compass,
  Flower,
  Image as ImageIcon,
  BookOpen
} from "lucide-react";

// Web Audio synthesizer for warm, lofi lulling ambient sound
// Chords: Am9 -> Fmaj7 -> Cmaj7 -> G6
class RomanticSynth {
  private ctx: AudioContext | null = null;
  private oscillators: OscillatorNode[] = [];
  private gains: GainNode[] = [];
  private mainGainNode: GainNode | null = null;
  private isPlaying = false;
  private intervalId: any = null;

  start() {
    if (this.isPlaying) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      this.mainGainNode = this.ctx.createGain();
      // Keep it extremely quiet, gentle, and warm
      this.mainGainNode.gain.setValueAtTime(0.035, this.ctx.currentTime);
      
      // Lofi lowpass filter to remove sharp frequencies
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(700, this.ctx.currentTime);
      
      this.mainGainNode.connect(filter);
      filter.connect(this.ctx.destination);
      
      this.isPlaying = true;
      
      const chords = [
        [110, 220, 261.63, 329.63, 392.00], // Am9 (A2, A3, C4, E4, G4)
        [87.31, 174.61, 261.63, 329.63, 349.23], // Fmaj7 (F2, F3, C4, E4, F4)
        [130.81, 261.63, 329.63, 392.00, 523.25], // Cmaj7 (C3, C4, E4, G4, C5)
        [98.00, 196.00, 246.94, 293.66, 392.00]   // G6 (G2, G3, B3, D4, G4)
      ];
      
      let chordIndex = 0;
      
      const playChord = () => {
        if (!this.isPlaying || !this.ctx || !this.mainGainNode) return;
        
        const now = this.ctx.currentTime;
        const freqs = chords[chordIndex];
        
        // Release previous notes softly
        this.oscillators.forEach((osc, idx) => {
          try {
            const g = this.gains[idx];
            if (g && this.ctx) {
              g.gain.cancelScheduledValues(now);
              g.gain.setValueAtTime(g.gain.value, now);
              g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
            }
            osc.stop(now + 1.3);
          } catch (e) {}
        });
        
        this.oscillators = [];
        this.gains = [];
        
        // Trigger new chord notes
        freqs.forEach(freq => {
          if (!this.ctx || !this.mainGainNode) return;
          
          const osc = this.ctx.createOscillator();
          const oscGain = this.ctx.createGain();
          
          // Triangle wave for a smooth, classic music-box tone
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          
          // Slow breathing attack
          oscGain.gain.setValueAtTime(0, now);
          oscGain.gain.linearRampToValueAtTime(0.18, now + 1.8);
          // Slow release
          oscGain.gain.setValueAtTime(0.18, now + 4.5);
          oscGain.gain.exponentialRampToValueAtTime(0.001, now + 5.9);
          
          osc.connect(oscGain);
          oscGain.connect(this.mainGainNode);
          
          osc.start(now);
          this.oscillators.push(osc);
          this.gains.push(oscGain);
        });
        
        chordIndex = (chordIndex + 1) % chords.length;
      };
      
      playChord();
      this.intervalId = setInterval(playChord, 6000);
    } catch (e) {
      console.warn("AudioContext failed to start:", e);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    
    const stopTime = this.ctx ? this.ctx.currentTime : 0;
    
    this.gains.forEach(g => {
      try {
        g.gain.cancelScheduledValues(stopTime);
        g.gain.setValueAtTime(g.gain.value, stopTime);
        g.gain.exponentialRampToValueAtTime(0.001, stopTime + 0.3);
      } catch (e) {}
    });
    
    this.oscillators.forEach(osc => {
      try { osc.stop(stopTime + 0.4); } catch(e) {}
    });
    
    this.oscillators = [];
    this.gains = [];
    
    setTimeout(() => {
      if (this.ctx && !this.isPlaying) {
        this.ctx.close();
        this.ctx = null;
      }
    }, 500);
  }
}

// Particle details
interface LeafParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  swing: number;
  color: string;
}

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [synthActive, setSynthActive] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<"romantic" | "mystery" | "cozy">("romantic");
  const [customSecretText, setCustomSecretText] = useState("Meeting you was like listening to a song for the first time and knowing it would be my favorite forever.");
  const [typedLetterContent, setTypedLetterContent] = useState("");
  
  // Custom lofi synth instance
  const synthRef = useRef<RomanticSynth | null>(null);

  // Scroll effect references
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Background floating blobs parallax
  const bgBlobY1 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgBlobY2 = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  // Set up synth on client side
  useEffect(() => {
    setMounted(true);
    synthRef.current = new RomanticSynth();
    return () => {
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, []);

  // Trigger typewriter effect when envelope opens
  useEffect(() => {
    if (envelopeOpen) {
      setTypedLetterContent("");
      let i = 0;
      const interval = setInterval(() => {
        if (i < customSecretText.length) {
          setTypedLetterContent((prev) => prev + customSecretText.charAt(i));
          i++;
        } else {
          clearInterval(interval);
        }
      }, 35);
      return () => clearInterval(interval);
    } else {
      setTypedLetterContent("");
    }
  }, [envelopeOpen, customSecretText]);

  // Toggle ambient music synth
  const toggleSound = () => {
    if (!synthRef.current) return;
    if (synthActive) {
      synthRef.current.stop();
      setSynthActive(false);
    } else {
      synthRef.current.start();
      setSynthActive(true);
      // Auto open envelope to complete experience
      setEnvelopeOpen(true);
    }
  };

  // Open envelope and start sound
  const handleOpenEnvelope = () => {
    setEnvelopeOpen(true);
    if (!synthActive && synthRef.current) {
      synthRef.current.start();
      setSynthActive(true);
    }
  };

  // Generate dynamic soft floating petals/particles safely (avoid hydration errors)
  const particles: LeafParticle[] = React.useMemo(() => {
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage x-axis
      y: 105, // start off-screen bottom
      size: Math.random() * 8 + 6,
      delay: Math.random() * 10,
      duration: Math.random() * 8 + 8,
      swing: Math.random() * 15 + 10,
      color: Math.random() > 0.4 ? "#F7D6E0" : "#E7C8A0" // soft pink or gold
    }));
  }, []);

  // Theme presets
  const themePresets = {
    romantic: {
      cardBg: "bg-[#FFF9F6]",
      textColor: "text-[#1F1A1D]",
      accentText: "text-[#D8A7B1]",
      border: "border-[#F7D6E0]/40",
      accentBg: "bg-[#F7D6E0]",
      musicWave: "bg-[#D8A7B1]",
      envelopeColor: "bg-[#F7D6E0]"
    },
    mystery: {
      cardBg: "bg-[#291B24]",
      textColor: "text-[#FFF9F6]",
      accentText: "text-[#E7C8A0]",
      border: "border-[#E7C8A0]/30",
      accentBg: "bg-[#E7C8A0]",
      musicWave: "bg-[#E7C8A0]",
      envelopeColor: "bg-[#3D2536]"
    },
    cozy: {
      cardBg: "bg-[#F5E6DA]",
      textColor: "text-[#4A3D34]",
      accentText: "text-[#D8A7B1]",
      border: "border-[#D8A7B1]/40",
      accentBg: "bg-[#D8A7B1]",
      musicWave: "bg-[#D8A7B1]",
      envelopeColor: "bg-[#EAD5C3]"
    }
  };

  const activeTheme = themePresets[selectedTheme];

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-[#1F1A1D] text-[#FFF9F6] bg-grain overflow-hidden flex flex-col font-sans">
      
      {/* Background Soft Ambient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          style={{ y: bgBlobY1 }}
          className="absolute -top-[10%] -left-[10%] w-[60%] sm:w-[45%] aspect-square rounded-full bg-dreamy-pink opacity-[0.14] blur-[100px] sm:blur-[140px] animate-pulse-slow"
        />
        <motion.div
          style={{ y: bgBlobY2 }}
          className="absolute top-[40%] -right-[15%] w-[70%] sm:w-[50%] aspect-square rounded-full bg-soft-gold opacity-[0.09] blur-[120px] sm:blur-[160px] animate-pulse-slow"
        />
        <div className="absolute bottom-[10%] -left-[10%] w-[60%] sm:w-[40%] aspect-square rounded-full bg-muted-rose opacity-[0.11] blur-[100px] sm:blur-[140px]" />
      </div>

      {/* Floating Particles/Petals (Client-only rendering to avoid SSR issues) */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full filter blur-[1px]"
              style={{
                width: p.size,
                height: p.size,
                x: `${p.x}vw`,
                y: `${p.y}vh`,
                backgroundColor: p.color,
                opacity: 0.25
              }}
              animate={{
                y: ["105vh", "-10vh"],
                x: [
                  `${p.x}vw`,
                  `${p.x + (Math.random() > 0.5 ? p.swing : -p.swing) * 0.15}vw`,
                  `${p.x}vw`
                ],
                rotate: [0, 360]
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}

      {/* Aesthetic Floating Header */}
      <header className="sticky top-0 w-full z-40 px-6 py-4 glass-romantic transition-all duration-300">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Heart className="w-5 h-5 text-dreamy-pink fill-dreamy-pink/30 animate-pulse" />
            <span className="font-serif text-lg tracking-wide font-bold">Secret Gift</span>
            <span className="font-handwritten text-sm text-soft-gold ml-1">for sweethearts</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <button
              onClick={toggleSound}
              className="p-2 rounded-full border border-dreamy-pink/20 hover:border-dreamy-pink/60 transition-colors flex items-center justify-center bg-[#1F1A1D]/40 text-[#FFF9F6]"
              title={synthActive ? "Mute soundtrack" : "Play warm lofi lulling track"}
            >
              {synthActive ? (
                <Volume2 className="w-4 h-4 text-dreamy-pink animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4 text-mist-gray" />
              )}
            </button>
            <a
              href="#create"
              className="text-xs sm:text-sm font-medium tracking-wide bg-[#FFF9F6] text-[#1F1A1D] px-4 py-2 rounded-full hover:bg-dreamy-pink hover:scale-105 transition-all shadow-md font-sans"
            >
              Create Gift
            </a>
          </motion.div>
        </div>
      </header>

      {/* Main Section */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 z-20 flex flex-col items-center">
        
        {/* Cinematic Hero Section */}
        <section className="w-full pt-12 pb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-dreamy-pink/20 bg-dreamy-pink/5 mb-6 text-xs text-dreamy-pink tracking-widest uppercase font-sans"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Introducing a Cinematic Gifting Experience</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-[#FFF9F6] tracking-tight max-w-3xl leading-[1.1] mb-6"
          >
            A digital box of secrets, wrapped in <span className="text-transparent bg-clip-text bg-gradient-to-r from-dreamy-pink via-muted-rose to-soft-gold">raw emotion.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="text-[#D9D9D9] font-sans text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl px-2 mb-10 opacity-90"
          >
            Send a private, beautiful digital envelope designed for the quiet romantics and distant hearts. Combine interactive bouquets, memories, custom playlists, and secret letters that unfold like a warm romantic movie.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center px-4"
          >
            <a
              href="#create"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-dreamy-pink to-muted-rose text-[#1F1A1D] rounded-2xl font-semibold text-base shadow-lg hover:shadow-dreamy-pink/25 hover:scale-105 hover:brightness-105 transition-all duration-300 flex items-center justify-center gap-2 group font-sans border border-dreamy-pink/20"
            >
              <span>Create Secret Gift</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <button
              onClick={toggleSound}
              className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-dreamy-pink/20 rounded-2xl text-[#FFF9F6] font-medium text-base shadow-sm hover:bg-white/10 hover:border-dreamy-pink/40 transition-all duration-300 flex items-center justify-center gap-2 font-sans"
            >
              {synthActive ? <Pause className="w-5 h-5 text-soft-gold" /> : <Play className="w-5 h-5 text-dreamy-pink" />}
              <span>{synthActive ? "Pause Soundbox" : "Tune Soundtrack"}</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 1.2, duration: 1.5 }}
            className="mt-16 flex flex-col items-center gap-2 text-xs text-mist-gray font-sans cursor-pointer"
            onClick={() => document.getElementById("mockup-section")?.scrollIntoView({ behavior: "smooth" })}
          >
            <span>Tap to open the live envelope preview</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </motion.div>
        </section>

        {/* INTERACTIVE MOCKUP SECTION (THE PIECE DE RESISTANCE) */}
        <section id="mockup-section" className="w-full max-w-lg mx-auto py-8 px-4 flex flex-col items-center mb-28">
          
          <div className="w-full text-center mb-8">
            <span className="font-handwritten text-2xl text-soft-gold block mb-2">experience the magic</span>
            <h2 className="text-2xl font-serif font-semibold text-[#FFF9F6]">Unwrap the Digital Mystery</h2>
            <p className="text-xs text-mist-gray font-sans mt-2">Draft your note below, then tap the envelope to open it</p>
          </div>

          {/* Theme Selector for Mockup */}
          <div className="flex items-center justify-center gap-2.5 mb-8 bg-[#1F1A1D]/80 border border-dreamy-pink/15 p-1.5 rounded-full z-30">
            <button
              onClick={() => setSelectedTheme("romantic")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                selectedTheme === "romantic"
                  ? "bg-dreamy-pink text-[#1F1A1D] shadow"
                  : "text-mist-gray hover:text-[#FFF9F6]"
              }`}
            >
              🌸 <span className="font-sans">Romantic Pink</span>
            </button>
            <button
              onClick={() => setSelectedTheme("mystery")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                selectedTheme === "mystery"
                  ? "bg-soft-gold text-[#1F1A1D] shadow"
                  : "text-mist-gray hover:text-[#FFF9F6]"
              }`}
            >
              🌙 <span className="font-sans">Dark Mystery</span>
            </button>
            <button
              onClick={() => setSelectedTheme("cozy")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                selectedTheme === "cozy"
                  ? "bg-warm-beige text-[#1F1A1D] shadow"
                  : "text-mist-gray hover:text-[#FFF9F6]"
              }`}
            >
              🧸 <span className="font-sans">Warm Cozy</span>
            </button>
          </div>

          {/* Interactive Envelope and Card Container */}
          <div className="relative w-full aspect-[4/5] sm:max-h-[500px] flex items-center justify-center z-20">
            <AnimatePresence mode="wait">
              {!envelopeOpen ? (
                /* CLOSED ENVELOPE state */
                <motion.div
                  key="closed-envelope"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  onClick={handleOpenEnvelope}
                  className="w-[85%] aspect-[1.4] bg-[#291B24] border border-dreamy-pink/20 rounded-2xl p-6 shadow-2xl relative cursor-pointer group flex flex-col justify-between overflow-hidden shadow-dreamy-pink/5"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                >
                  {/* Textured Grain overlay */}
                  <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.06]" />
                  
                  {/* Subtle Glow inside */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-dreamy-pink/10 to-transparent pointer-events-none" />

                  {/* Envelope lines design */}
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-dreamy-pink/30 to-transparent" />
                  
                  {/* Top Seal Details */}
                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span className="font-serif text-[#FFF9F6]/80 text-xs tracking-wider uppercase">Private Mail</span>
                      <span className="font-handwritten text-sm text-soft-gold mt-1">for someone beautiful</span>
                    </div>
                    <div className="w-7 h-7 rounded-full border border-dreamy-pink/30 flex items-center justify-center text-dreamy-pink/50">
                      <Lock className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Center Wax Seal */}
                  <div className="absolute inset-0 flex items-center justify-center flex-col gap-2.5">
                    <motion.div
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="w-14 h-14 rounded-full bg-gradient-to-r from-muted-rose to-dreamy-pink border border-white/20 shadow-lg flex items-center justify-center cursor-pointer group-hover:brightness-110 active:scale-95 transition-all z-20"
                    >
                      <Heart className="w-6 h-6 text-[#1F1A1D] fill-[#1F1A1D]/80" />
                    </motion.div>
                    <span className="font-handwritten text-base text-dreamy-pink/90 tracking-wide mt-1 animate-pulse">tap wax seal to open</span>
                  </div>

                  {/* Stamp detail */}
                  <div className="self-end border border-dashed border-dreamy-pink/30 rounded px-2.5 py-1 text-[10px] text-dreamy-pink/50 font-serif uppercase tracking-widest select-none">
                    Gift N° 520
                  </div>
                </motion.div>
              ) : (
                /* OPENED CINEMATIC SCRAPBOOK STAGE */
                <motion.div
                  key="opened-envelope"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`w-full h-full ${activeTheme.cardBg} ${activeTheme.textColor} border ${activeTheme.border} rounded-[24px] p-5 shadow-2xl relative flex flex-col justify-between overflow-hidden transition-colors duration-500`}
                >
                  {/* Textured Grain overlay */}
                  <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.08]" />

                  {/* Back button/Seal toggle */}
                  <button
                    onClick={() => setEnvelopeOpen(false)}
                    className="absolute top-4 right-4 text-xs font-sans border border-current opacity-60 hover:opacity-100 rounded-full px-2.5 py-1 transition-opacity z-30"
                  >
                    Close
                  </button>

                  {/* 1. Music Wave & Ambient Indicator (Header of Gift) */}
                  <div className="flex items-center justify-between z-10 w-full">
                    <div className="flex items-center gap-2">
                      <Music className={`w-4 h-4 ${activeTheme.accentText} animate-bounce`} />
                      <div className="flex items-center gap-0.5 h-3">
                        <span className={`w-0.5 h-2 ${activeTheme.musicWave} rounded-full animate-float-fast`} />
                        <span className={`w-0.5 h-3 ${activeTheme.musicWave} rounded-full animate-float-medium`} />
                        <span className={`w-0.5 h-1.5 ${activeTheme.musicWave} rounded-full animate-float-slow`} />
                        <span className={`w-0.5 h-2.5 ${activeTheme.musicWave} rounded-full animate-float-medium`} />
                      </div>
                      <span className="text-[10px] font-sans opacity-70">Playing &quot;Romantic Sleep synth.mp3&quot;</span>
                    </div>
                  </div>

                  {/* 2. Interactive Polaroid Layer */}
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="w-full flex justify-center my-4 z-10"
                  >
                    <div className="w-[85%] sm:w-[80%] aspect-[4/5] bg-white text-[#1F1A1D] p-3 pb-7 shadow-lg rounded border border-[#1f1a1d]/5 relative -rotate-3 hover:rotate-0 transition-transform duration-300 flex flex-col">
                      
                      {/* Polaroid Image Box */}
                      <div className="relative flex-1 w-full bg-[#EAD5C3]/40 rounded overflow-hidden flex items-center justify-center min-h-[140px] border border-black/5">
                        
                        {/* Polaroid Theme-specific illustration */}
                        <AnimatePresence mode="wait">
                          {selectedTheme === "romantic" && (
                            <motion.div
                              key="rose"
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              className="flex flex-col items-center"
                            >
                              <Flower className="w-12 h-12 text-[#D8A7B1] animate-pulse" />
                              <span className="text-[11px] font-serif text-[#D8A7B1] mt-2 italic">interactive flower bouquet</span>
                            </motion.div>
                          )}
                          {selectedTheme === "mystery" && (
                            <motion.div
                              key="star"
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              className="flex flex-col items-center"
                            >
                              <Sparkles className="w-12 h-12 text-[#E7C8A0] animate-spin-slow" />
                              <span className="text-[11px] font-serif text-[#E7C8A0] mt-2 italic">constellation secret</span>
                            </motion.div>
                          )}
                          {selectedTheme === "cozy" && (
                            <motion.div
                              key="cozy"
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              className="flex flex-col items-center"
                            >
                              <Heart className="w-12 h-12 text-[#D8A7B1] fill-[#D8A7B1]/30 animate-pulse" />
                              <span className="text-[11px] font-serif text-[#D8A7B1] mt-2 italic">cozy handwritten scrapbook</span>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Tape Graphic */}
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-5 bg-[#F5E6DA]/60 backdrop-blur-[2px] border-x border-dashed border-black/5 -rotate-2" />
                      </div>

                      {/* Polaroid Handwritten Label */}
                      <div className="text-center font-handwritten text-lg mt-3 text-black/80">
                        our sweet little memory ✨
                      </div>
                    </div>
                  </motion.div>

                  {/* 3. The Cinematic Letter Room */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="flex-1 w-full flex flex-col justify-center px-4 py-2 z-10"
                  >
                    <div className="font-handwritten text-lg sm:text-xl leading-relaxed text-center px-2 py-1 italic relative min-h-[70px] max-h-[110px] overflow-y-auto no-scrollbar">
                      {typedLetterContent}
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className={`inline-block w-1.5 h-5 ${activeTheme.accentBg} ml-0.5`}
                      />
                    </div>
                  </motion.div>

                  {/* 4. Handcrafted bottom accent */}
                  <div className="w-full flex items-center justify-between text-[10px] font-serif uppercase tracking-widest opacity-60 z-10">
                    <span>Secret Gift platform</span>
                    <span>100% private and private-coded</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* MINI SANDBOX: TYPE YOUR SECRET NOTE */}
        <section className="w-full max-w-md mx-auto px-4 mb-24 z-30">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full bg-[#1F1A1D]/80 border border-dreamy-pink/15 rounded-2xl p-5 shadow-lg relative"
          >
            <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.04]" />
            <label className="block text-xs font-serif uppercase tracking-widest text-dreamy-pink mb-2 font-medium">
              💡 Micro-preview Sandbox
            </label>
            <p className="text-xs text-mist-gray font-sans mb-3.5">
              Draft your custom love note here. It will automatically update the interactive letter in the mockup above!
            </p>
            <textarea
              value={customSecretText}
              onChange={(e) => setCustomSecretText(e.target.value)}
              maxLength={150}
              placeholder="Write a tiny confession, a song lyric, or a lovely memory..."
              className="w-full bg-[#1F1A1D]/40 border border-dreamy-pink/20 rounded-xl p-3 text-sm text-[#FFF9F6] font-sans placeholder-mist-gray/40 focus:outline-none focus:border-dreamy-pink/70 transition-colors h-20 resize-none"
            />
            <div className="flex justify-between items-center mt-2.5 text-[10px] text-mist-gray">
              <span>Supports up to 150 characters</span>
              <span>{customSecretText.length}/150</span>
            </div>
          </motion.div>
        </section>

        {/* IMMERSIVE FEATURE DISPLAY */}
        <section className="w-full py-16 border-t border-dreamy-pink/10 relative">
          <div className="max-w-3xl mx-auto text-center mb-16 px-4">
            <span className="font-handwritten text-2xl text-soft-gold block mb-2">curated emotional tools</span>
            <h2 className="text-3xl font-serif font-semibold text-[#FFF9F6]">Everything is Crafted to Feel Personal</h2>
            <p className="text-sm text-mist-gray font-sans mt-3 max-w-xl mx-auto leading-relaxed">
              We stripped away standard templates, social feeds, and dashboard components. Here is what we crafted for you instead:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto px-4">
            
            {/* Feature 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-[#1F1A1D]/60 border border-dreamy-pink/10 rounded-3xl p-6 relative flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.03]" />
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-dreamy-pink/10 flex items-center justify-center text-dreamy-pink shrink-0 border border-dreamy-pink/20">
                  <Flower className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Interactive Bouquets</h3>
                  <p className="text-sm text-mist-gray font-sans mt-2.5 leading-relaxed">
                    Unwrap digital floral bouquets of roses, daisies, and lavender that respond beautifully to touch and never fade away.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-[#1F1A1D]/60 border border-dreamy-pink/10 rounded-3xl p-6 relative flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.03]" />
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-soft-gold/10 flex items-center justify-center text-soft-gold shrink-0 border border-soft-gold/20">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Polaroid Scrapbook Pages</h3>
                  <p className="text-sm text-mist-gray font-sans mt-2.5 leading-relaxed">
                    Combine sweet, glowing polaroid photos, personal caption titles, tactile scrapbook tape textures, and faded grainy borders.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-[#1F1A1D]/60 border border-dreamy-pink/10 rounded-3xl p-6 relative flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.03]" />
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-muted-rose/10 flex items-center justify-center text-muted-rose shrink-0 border border-muted-rose/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Letter-by-Letter Cinematic Letters</h3>
                  <p className="text-sm text-mist-gray font-sans mt-2.5 leading-relaxed">
                    Paced letter typing effects that slow down the reveal, forcing the reader to take a breath and absorb every word as you wrote it.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Feature 4 */}
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-[#1F1A1D]/60 border border-dreamy-pink/10 rounded-3xl p-6 relative flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.03]" />
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-dreamy-pink/10 flex items-center justify-center text-dreamy-pink shrink-0 border border-dreamy-pink/20">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Dreamy Ambient Chords</h3>
                  <p className="text-sm text-mist-gray font-sans mt-2.5 leading-relaxed">
                    Pick vintage lofi chords or mysterious spacey ambient music that loops softly in the background when your sweetheart opens the gift.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* STEP-BY-STEP EMOTIONAL JOURNEY */}
        <section className="w-full py-16 border-t border-dreamy-pink/10 relative">
          <div className="max-w-3xl mx-auto text-center mb-16 px-4">
            <span className="font-handwritten text-2xl text-soft-gold block mb-2">how it works</span>
            <h2 className="text-3xl font-serif font-semibold text-[#FFF9F6]">Three Steps to Gifting Magic</h2>
          </div>

          <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl mx-auto px-4">
            
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-dreamy-pink text-[#1F1A1D] flex items-center justify-center font-serif font-bold text-base mb-4 shadow">
                1
              </div>
              <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Select Your Mood</h3>
              <p className="text-xs sm:text-sm text-mist-gray font-sans mt-2 max-w-xs leading-relaxed">
                Choose from Romantic Pink, Dark Mystery, Cozy Warm, or Elegant White to frame your feelings beautifully.
              </p>
            </div>

            {/* Divider line for desktop */}
            <div className="hidden md:block w-px bg-dreamy-pink/10 self-stretch my-6" />

            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-soft-gold text-[#1F1A1D] flex items-center justify-center font-serif font-bold text-base mb-4 shadow">
                2
              </div>
              <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Assemble Your Secrets</h3>
              <p className="text-xs sm:text-sm text-mist-gray font-sans mt-2 max-w-xs leading-relaxed">
                Add photos, customize floral arrangements, choose soft audio backdrops, and draft your handwritten note.
              </p>
            </div>

            {/* Divider line for desktop */}
            <div className="hidden md:block w-px bg-dreamy-pink/10 self-stretch my-6" />

            {/* Step 3 */}
            <div className="flex-1 flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-muted-rose text-[#1F1A1D] flex items-center justify-center font-serif font-bold text-base mb-4 shadow">
                3
              </div>
              <h3 className="text-lg font-serif font-medium text-[#FFF9F6]">Send the Secret Link</h3>
              <p className="text-xs sm:text-sm text-mist-gray font-sans mt-2 max-w-xs leading-relaxed">
                We generate a private, unique URL. Your partner opens it to trigger the full cinematic unwrapping sequence.
              </p>
            </div>

          </div>
        </section>

        {/* ROMANTIC ACCORDION FAQ */}
        <section className="w-full py-16 border-t border-dreamy-pink/10">
          <div className="max-w-xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="font-handwritten text-2xl text-soft-gold block mb-1">common questions</span>
              <h2 className="text-2xl font-serif font-semibold text-[#FFF9F6]">Whispered Clarifications</h2>
            </div>

            <div className="space-y-4">
              
              <FaqItem
                question="How does the recipient open the gift?"
                answer="They receive a unique, secret link from you. Clicking it triggers a quiet full-screen opening experience: soft ambient audio fades in, a beautiful wax seal snaps open, and the scrapbook pages and letters glide upwards in a cinematic reveal."
              />

              <FaqItem
                question="Do they need to sign up or download an app?"
                answer="Never. We believe intimacy should be effortless and devoid of corporate friction. The recipient can view, read, and listen to the scrapbook instantly in any browser without logging in."
              />

              <FaqItem
                question="Is this secure and private?"
                answer="Yes, completely. There are no public galleries, feed indexes, or social feeds. Every gift is locked in a secure PostgreSQL server and remains accessible exclusively via the secret slug URL you share."
              />

              <FaqItem
                question="Can I customize the musical soundtrack?"
                answer="Absolutely. You can select from various high-quality synthesized acoustic tones, romantic music box frequencies, or dreamy lofi synths. All play gently in the background as they explore."
              />

            </div>
          </div>
        </section>

        {/* FINAL HERO CALL TO ACTION BANNERS */}
        <section id="create" className="w-full py-16 mb-16">
          <div className="w-full max-w-3xl mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="bg-gradient-to-br from-[#291B24] via-[#1F1A1D] to-[#2D1F2D] border border-dreamy-pink/15 rounded-[32px] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl"
            >
              {/* Grain & soft lighting */}
              <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.06]" />
              <div className="absolute -top-[30%] left-1/4 w-[50%] aspect-square rounded-full bg-dreamy-pink opacity-[0.08] blur-[80px]" />

              <span className="font-handwritten text-2xl text-soft-gold block mb-3">create a memory today</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FFF9F6] mb-4">Ready to touch a heart from miles away?</h2>
              
              <p className="text-xs sm:text-sm text-mist-gray font-sans max-w-md mx-auto leading-relaxed mb-8">
                Compose your digital scrapbook in less than 5 minutes. High-speed, high-aesthetic, guest-first creation process. No signup required for your first gift.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => alert("Creating Secret Gift... Redirecting to dynamic builder!")}
                  className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-dreamy-pink via-muted-rose to-soft-gold text-[#1F1A1D] rounded-2xl font-semibold text-lg shadow-lg hover:shadow-dreamy-pink/30 hover:scale-105 hover:brightness-105 transition-all duration-300 flex items-center justify-center gap-2.5 font-sans"
                >
                  <Heart className="w-5 h-5 fill-current" />
                  <span>Create Secret Gift</span>
                </button>
              </div>

              <div className="mt-8 flex items-center justify-center gap-5 text-[10px] uppercase tracking-widest text-mist-gray/60 font-serif">
                <span className="flex items-center gap-1.5"><Lock className="w-3 h-3 text-dreamy-pink" /> 100% Private</span>
                <span>•</span>
                <span className="flex items-center gap-1.5"><Compass className="w-3 h-3 text-soft-gold" /> No Install Required</span>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      {/* COZY FOOTER */}
      <footer className="w-full py-12 px-6 border-t border-dreamy-pink/5 bg-[#1F1A1D] relative z-20">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-dreamy-pink fill-dreamy-pink/40" />
              <span className="font-serif text-base tracking-wide font-bold">Secret Gift</span>
            </div>
            <p className="text-xs text-mist-gray font-sans mt-1 max-w-xs">
              Made with quiet tenderness for distant hearts, midnight dreamers, and sweethearts everywhere.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-xs font-serif uppercase tracking-widest text-mist-gray/70">
            <a href="#create" className="hover:text-dreamy-pink transition-colors">Start Gift</a>
            <a href="#mockup-section" className="hover:text-dreamy-pink transition-colors">Unwrap Preview</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-dreamy-pink transition-colors">Source</a>
          </div>

        </div>

        <div className="max-w-5xl mx-auto text-center mt-8 pt-6 border-t border-dreamy-pink/5">
          <p className="text-[10px] text-mist-gray/40 font-sans tracking-wide">
            © {new Date().getFullYear()} Secret Gift. Designed under strict emotional design system guidelines.
          </p>
        </div>
      </footer>
    </div>
  );
}

// Compact, clean, aesthetic FAQ component
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-dreamy-pink/10 pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left py-2 font-serif text-[#FFF9F6] font-medium text-sm sm:text-base hover:text-dreamy-pink transition-colors group focus:outline-none"
      >
        <span>{question}</span>
        <ChevronDown
          className={`w-4 h-4 text-mist-gray group-hover:text-dreamy-pink transition-transform duration-300 ${
            open ? "rotate-180 text-dreamy-pink" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-xs sm:text-sm text-mist-gray font-sans pt-2 pb-1 leading-relaxed leading-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

