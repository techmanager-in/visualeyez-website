import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Gift,
  Snowflake,
  Sparkles,
  X,
} from 'lucide-react';
import { PageRoute } from '../data/visualEyezData';
import { ShimmerButton } from './ui/kokonut/MotionPrimitives';
import { SnowflakeReflexChallenge } from './SnowflakeReflexChallenge';

export type SnellenGiftLetter = 'E' | 'F' | 'P';

interface ChristmasThemeOverlayProps {
  enabled: boolean;
  easyReading: boolean;
  foundLetters: SnellenGiftLetter[];
  onOpenCertificate: () => void;
  onNavigate: (route: PageRoute) => void;
}

interface SparkleBurst {
  id: number;
  x: number;
  y: number;
  color: string;
  dx: number;
  dy: number;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  wobble: number;
  wobbleSpeed: number;
  opacity: number;
  tint: string;
}

function SnowfallCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = Math.min(85, Math.max(42, Math.round(width / 18)));
    const tints = ['#ffffff', '#e0f2fe', '#bae6fd', '#f8fafc'];
    const flakes: Flake[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.8 + (i % 4) * 1.1 + Math.random() * 1.4,
      vy: 0.55 + Math.random() * 1.15,
      vx: -0.25 + Math.random() * 0.5,
      wobble: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.01 + Math.random() * 0.02,
      opacity: 0.55 + Math.random() * 0.4,
      tint: tints[i % tints.length],
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.wobble += f.wobbleSpeed;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.wobble) * 0.45;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.fillStyle = f.tint;
        ctx.strokeStyle = 'rgba(11, 37, 69, 0.16)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Crisp 6-point crystal sparkle for larger flakes
        if (f.r > 3.8) {
          ctx.strokeStyle = 'rgba(0, 149, 217, 0.35)';
          ctx.lineWidth = 0.85;
          for (let a = 0; a < 3; a++) {
            const ang = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(f.x - Math.cos(ang) * f.r * 1.15, f.y - Math.sin(ang) * f.r * 1.15);
            ctx.lineTo(f.x + Math.cos(ang) * f.r * 1.15, f.y + Math.sin(ang) * f.r * 1.15);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}

function SantaSleighSvg() {
  return (
    <svg
      viewBox="0 0 380 124"
      className="h-20 w-60 sm:h-24 sm:w-72 drop-shadow-[0_10px_16px_rgba(11,37,69,0.28)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sleigh-crimson" x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id="sleigh-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="deer-coat" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#5c2808" />
        </linearGradient>
        <radialGradient id="rudolph-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d4d" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ef4444" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sack-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="60%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0b2545" />
        </linearGradient>
      </defs>

      {/* Shimmering Stardust Trail behind sleigh */}
      <g className="ve-twinkle">
        <path d="M18 82 L21 76 L24 82 L30 85 L24 88 L21 94 L18 88 L12 85 Z" fill="#fde047" />
        <circle cx="8" cy="74" r="2.2" fill="#7dd3fc" />
        <circle cx="32" cy="70" r="1.8" fill="#fde68a" />
        <circle cx="14" cy="98" r="2" fill="#ffffff" />
      </g>

      {/* Golden Reins */}
      <path d="M138 66 Q204 72 260 56" fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M138 70 Q218 78 320 55" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />

      {/* Lead Reindeer (Cute Rudolph!) */}
      <g transform="translate(292, 26)">
        <g className="ve-reindeer-gallop">
        {/* Curved Golden-Brown Antlers */}
        <path
          d="M32 22 C30 12, 26 6, 22 4 M28 13 L21 12 M34 21 C38 11, 43 6, 48 5 M38 12 L44 13"
          stroke="#78350f"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cute Fluffy Tail */}
        <ellipse cx="4" cy="34" rx="4.2" ry="3.2" fill="#fef3c7" />
        {/* Galloping Legs */}
        <path d="M10 42 L2 55 M17 44 L14 58" stroke="#78350f" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M28 42 L38 53 M33 40 L44 48" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
        {/* Body + Soft Cream Belly */}
        <ellipse cx="21" cy="38" rx="17" ry="10.5" fill="url(#deer-coat)" />
        <ellipse cx="22" cy="43" rx="11" ry="4.5" fill="#fde68a" fillOpacity="0.65" />
        {/* Red Festive Harness + Golden Jingle Bell */}
        <path d="M27 29 Q32 37 29 45" stroke="#dc2626" strokeWidth="3.4" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="39" r="3.4" fill="url(#sleigh-gold)" stroke="#78350f" strokeWidth="0.8" />
        {/* Neck & Cute Rounded Head */}
        <path d="M26 34 C28 24, 31 19, 36 18 L43 22 C45 26, 40 33, 33 36 Z" fill="url(#deer-coat)" />
        <ellipse cx="41" cy="24" rx="8.5" ry="6.8" fill="url(#deer-coat)" />
        {/* Cute Ear */}
        <ellipse cx="32" cy="18" rx="4" ry="2.2" transform="rotate(-25 32 18)" fill="#b45309" />
        {/* Warm Expressive Eye + Catchlight + Rosy Cheek */}
        <circle cx="40" cy="22" r="2.2" fill="#0b2545" />
        <circle cx="40.7" cy="21.3" r="0.8" fill="#ffffff" />
        <ellipse cx="38" cy="26" rx="2.3" ry="1.4" fill="#fb7185" fillOpacity="0.55" />
        {/* Glowing Rudolph Cherry Nose */}
        <circle cx="49" cy="24" r="9" fill="url(#rudolph-glow)" />
        <circle cx="49" cy="24" r="3.8" fill="#ef4444" stroke="#fecaca" strokeWidth="0.8" />
        <circle cx="48" cy="22.8" r="1.2" fill="#ffffff" fillOpacity="0.85" />
        </g>
      </g>

      {/* Companion Reindeer (Dasher) */}
      <g transform="translate(226, 33)">
        <g className="ve-reindeer-gallop" style={{ animationDelay: '0.28s' }}>
        <path
          d="M28 21 C26 11, 22 6, 18 4 M25 12 L19 11 M31 20 C35 10, 40 6, 44 5"
          stroke="#78350f"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="4" cy="32" rx="3.8" ry="2.8" fill="#fef3c7" />
        <path d="M9 40 L2 52 M16 41 L14 55" stroke="#78350f" strokeWidth="2.9" strokeLinecap="round" />
        <path d="M26 39 L35 50 M31 37 L40 46" stroke="#92400e" strokeWidth="2.9" strokeLinecap="round" />
        <ellipse cx="19" cy="35" rx="15" ry="9.5" fill="url(#deer-coat)" />
        <path d="M25 27 Q29 34 26 42" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="29" cy="36" r="2.8" fill="url(#sleigh-gold)" />
        <ellipse cx="37" cy="23" rx="7.8" ry="6.2" fill="url(#deer-coat)" />
        <circle cx="37" cy="21.5" r="2" fill="#0b2545" />
        <circle cx="37.6" cy="20.9" r="0.7" fill="#ffffff" />
        <circle cx="44.5" cy="23.5" r="2.3" fill="#451a03" />
        </g>
      </g>

      {/* Overflowing Optical Gift Sack & Candy Cane in back of sleigh */}
      <g transform="translate(56, 34)">
        {/* Candy Cane */}
        <path
          d="M8 22 L8 10 A5 5 0 0 1 18 10"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M8 22 L8 10 A5 5 0 0 1 18 10"
          fill="none"
          stroke="#ef4444"
          strokeWidth="4.2"
          strokeDasharray="3.5 3.5"
          strokeLinecap="round"
        />
        {/* Wrapped Presents */}
        <rect x="20" y="6" width="16" height="15" rx="3" fill="#12a150" transform="rotate(-10 28 13)" />
        <rect x="26" y="6" width="3.5" height="15" fill="#fde047" transform="rotate(-10 28 13)" />
        <rect x="33" y="10" width="14" height="13" rx="3" fill="#f48221" transform="rotate(12 40 16)" />
        <rect x="38" y="10" width="3" height="13" fill="#ffffff" transform="rotate(12 40 16)" />
        {/* Cyan Gift Sack */}
        <circle cx="24" cy="29" r="17" fill="url(#sack-cyan)" stroke="#0b2545" strokeWidth="1.5" />
        <path d="M12 20 Q24 25 36 20" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Cute Santa Seated in Sleigh */}
      <g transform="translate(94, 24)">
        {/* Velvet Coat Torso */}
        <path d="M8 34 C10 20, 32 20, 36 34 L38 48 L6 48 Z" fill="url(#sleigh-crimson)" />
        {/* Plush Collar */}
        <ellipse cx="22" cy="27" rx="12" ry="4" fill="#ffffff" />
        {/* Warm Face & Rosy Cheeks */}
        <circle cx="22" cy="18" r="10.5" fill="#fed7aa" />
        <ellipse cx="15" cy="20" rx="2.6" ry="1.6" fill="#fb7185" fillOpacity="0.65" />
        <ellipse cx="29" cy="20" rx="2.6" ry="1.6" fill="#fb7185" fillOpacity="0.65" />
        {/* Sparkling Eyes + Visual Eyez Gold Glasses */}
        <circle cx="18.5" cy="16.5" r="1.5" fill="#0b2545" />
        <circle cx="25.5" cy="16.5" r="1.5" fill="#0b2545" />
        <circle cx="18.5" cy="16.5" r="3.1" fill="none" stroke="#d97706" strokeWidth="1.1" />
        <circle cx="25.5" cy="16.5" r="3.1" fill="none" stroke="#d97706" strokeWidth="1.1" />
        <line x1="21.6" y1="16.5" x2="22.4" y2="16.5" stroke="#d97706" strokeWidth="1.1" />
        {/* Fluffy Scalloped Beard + Cute Mustache */}
        <path
          d="M11 20 C11 29, 17 34, 22 34 C27 34, 33 29, 33 20 C30 23, 26 23, 22 22 C18 23, 14 23, 11 20 Z"
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth="0.7"
        />
        <ellipse cx="22" cy="19.5" rx="2.1" ry="1.5" fill="#fb7185" />
        {/* Plush Santa Hat */}
        <path d="M12 12 C15 0, 29 -1, 34 9 L31 13 Z" fill="url(#sleigh-crimson)" />
        <rect x="10.5" y="10.5" width="22" height="4.6" rx="2.3" fill="#ffffff" />
        <circle cx="35.5" cy="9.5" r="3.4" fill="#ffffff" />
        {/* Waving Red Sleeve & Mitten */}
        <g className="ve-santa-wave">
          <path d="M31 32 L43 22" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <circle cx="44" cy="21" r="4.2" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />
        </g>
      </g>

      {/* Ornate Golden Sleigh Runners */}
      <path
        d="M36 96 C62 110, 128 110, 162 92 C170 87, 170 76, 161 76 C154 76, 154 84, 160 85"
        fill="none"
        stroke="url(#sleigh-gold)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path d="M68 96 L72 80 M128 97 L125 80" stroke="url(#sleigh-gold)" strokeWidth="3.2" strokeLinecap="round" />

      {/* Sculpted Crimson & Gold Sleigh Body */}
      <path
        d="M42 60 C46 88, 76 92, 118 92 L144 92 C158 92, 162 70, 152 62 C142 66, 134 72, 122 70 C112 68, 108 56, 94 64 L54 64 C47 64, 43 62, 42 60 Z"
        fill="url(#sleigh-crimson)"
        stroke="url(#sleigh-gold)"
        strokeWidth="2.5"
      />
      {/* Gold Filigree Swirl */}
      <path
        d="M58 76 Q96 86 144 74"
        fill="none"
        stroke="#fef08a"
        strokeWidth="1.8"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WalkingSantaSvg() {
  return (
    <svg
      viewBox="0 0 120 124"
      className="h-20 w-20 sm:h-24 sm:w-24 drop-shadow-[0_8px_14px_rgba(11,37,69,0.24)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="walk-coat" x1="20%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id="walk-skin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#fdba74" />
        </linearGradient>
        <linearGradient id="walk-sack" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="60%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#0b2545" />
        </linearGradient>
        <linearGradient id="walk-fur" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* Soft Ground Snow Shadow */}
      <ellipse cx="62" cy="116" rx="28" ry="5" fill="#0b2545" fillOpacity="0.16" />

      {/* Optical Gift Sack Slung Over Back */}
      <g transform="translate(8, 34)">
        <rect x="10" y="6" width="12" height="11" rx="2.5" fill="#12a150" transform="rotate(-14 16 11)" />
        <rect x="14.5" y="6" width="3" height="11" fill="#fde047" transform="rotate(-14 16 11)" />
        <path
          d="M20 18 L22 7 A4 4 0 0 1 30 7"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M20 18 L22 7 A4 4 0 0 1 30 7"
          fill="none"
          stroke="#ef4444"
          strokeWidth="3.5"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <circle cx="20" cy="34" r="18" fill="url(#walk-sack)" stroke="#0b2545" strokeWidth="1.6" />
        <path d="M9 22 Q20 27 31 22" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Back / Left Stepping Leg & Boot */}
      <g className="ve-santa-step-l">
        <rect x="44" y="88" width="12" height="17" rx="5" fill="#991b1b" />
        <rect x="43" y="99" width="14" height="5" rx="2.5" fill="url(#walk-fur)" />
        <path d="M41 103 C41 100, 56 100, 59 107 C61 112, 56 114, 46 114 C40 114, 39 109, 41 103 Z" fill="#0f172a" />
        <rect x="48" y="103" width="5" height="3.5" rx="1" fill="#fbbf24" />
      </g>

      {/* Front / Right Stepping Leg & Boot */}
      <g className="ve-santa-step-r">
        <rect x="64" y="88" width="12" height="17" rx="5" fill="#b91c1c" />
        <rect x="63" y="99" width="14" height="5" rx="2.5" fill="url(#walk-fur)" />
        <path d="M62 103 C62 100, 77 100, 81 107 C83 112, 77 114, 67 114 C61 114, 60 109, 62 103 Z" fill="#1e293b" />
        <rect x="70" y="103" width="5" height="3.5" rx="1" fill="#fbbf24" />
      </g>

      {/* Cozy Green & Gold Striped Scarf Tail */}
      <path d="M36 56 Q27 68 32 76 L41 72 Q41 62 46 56 Z" fill="#15803d" />
      <path d="M34 65 L40 63 M34 71 L40 69" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />

      {/* Chubby Plush Velvet Belly / Coat */}
      <rect x="35" y="50" width="50" height="44" rx="22" fill="url(#walk-coat)" />
      {/* Center Plush White Coat Trim */}
      <rect x="56.5" y="54" width="7" height="36" rx="3.5" fill="url(#walk-fur)" />
      {/* Deep Navy Belt & Gleaming Gold Buckle */}
      <path d="M36 73 Q60 77 84 73 L84 80 Q60 84 36 80 Z" fill="#0b2545" />
      <rect x="53.5" y="72" width="13" height="10" rx="2.5" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
      <rect x="57" y="74.5" width="6" height="5" rx="1" fill="#0b2545" />
      {/* Fluffy Coat Bottom Hem */}
      <path
        d="M32 90 C32 85, 88 85, 88 90 C88 97, 74 99, 60 99 C46 99, 32 97, 32 90 Z"
        fill="url(#walk-fur)"
        stroke="#e2e8f0"
        strokeWidth="1"
      />

      {/* Cozy Scarf Collar */}
      <rect x="42" y="48" width="36" height="8" rx="4" fill="#16a34a" />
      <path d="M48 49 L48 55 M60 49 L60 55 M72 49 L72 55" stroke="#fde047" strokeWidth="2" />

      {/* Cute Chibi Head */}
      <circle cx="60" cy="34" r="17" fill="url(#walk-skin)" />
      {/* Rosy Cheeks */}
      <ellipse cx="48" cy="36" rx="4" ry="2.4" fill="#fb7185" fillOpacity="0.65" />
      <ellipse cx="72" cy="36" rx="4" ry="2.4" fill="#fb7185" fillOpacity="0.65" />

      {/* Friendly Eyes + Catchlights + Visual Eyez Round Gold Glasses */}
      <circle cx="53.5" cy="30.5" r="2.3" fill="#0b2545" />
      <circle cx="54.2" cy="29.7" r="0.8" fill="#ffffff" />
      <circle cx="66.5" cy="30.5" r="2.3" fill="#0b2545" />
      <circle cx="67.2" cy="29.7" r="0.8" fill="#ffffff" />
      <circle cx="53.5" cy="30.5" r="4.8" fill="none" stroke="#d97706" strokeWidth="1.4" />
      <circle cx="66.5" cy="30.5" r="4.8" fill="none" stroke="#d97706" strokeWidth="1.4" />
      <line x1="58.3" y1="30.5" x2="61.7" y2="30.5" stroke="#d97706" strokeWidth="1.4" />

      {/* Fluffy Cloud Beard + Cute Button Nose & Mustache */}
      <path
        d="M41 35 C40 49, 50 58, 60 58 C70 58, 80 49, 79 35 C74 39, 67 39, 60 37 C53 39, 46 39, 41 35 Z"
        fill="url(#walk-fur)"
        stroke="#e2e8f0"
        strokeWidth="0.8"
      />
      <path d="M51 37 Q55 34 60 37 Q65 34 69 37 Q65 41 60 39 Q55 41 51 37 Z" fill="#ffffff" />
      <ellipse cx="60" cy="34.5" rx="3.4" ry="2.4" fill="#fb7185" />

      {/* Plush Velvet Santa Hat with Drooping Pom-Pom */}
      <path
        d="M42 24 C45 6, 63 2, 79 10 C87 14, 90 22, 86 27 C80 20, 74 22, 73 25 Z"
        fill="url(#walk-coat)"
      />
      <path d="M49 20 C52 11, 61 7, 70 8" fill="none" stroke="#fecaca" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M40 24 C40 19, 80 19, 80 24 C80 29, 70 30, 60 30 C50 30, 40 29, 40 24 Z"
        fill="url(#walk-fur)"
        stroke="#e2e8f0"
        strokeWidth="0.8"
      />
      <circle cx="87" cy="25" r="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />

      {/* Left Arm Holding Sack Strap */}
      <path d="M40 58 C34 60, 32 54, 34 48" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="34" cy="48" r="5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.8" />

      {/* Right Waving Arm & Cute Mitten */}
      <g className="ve-santa-wave">
        <path d="M80 58 C88 54, 95 45, 97 38" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="93.5" cy="44" r="4.5" fill="url(#walk-fur)" />
        <circle cx="98" cy="36" r="5.5" fill="#dc2626" />
        <circle cx="94" cy="35" r="2.2" fill="#dc2626" />
      </g>
    </svg>
  );
}

export function ChristmasThemeOverlay({
  enabled,
  easyReading,
  foundLetters,
  onOpenCertificate,
  onNavigate,
}: ChristmasThemeOverlayProps) {
  const active = enabled && !easyReading;
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'reflex' | 'glare' | 'hunt'>('reflex');
  const [clarityPct, setClarityPct] = useState(35);
  const [sparkles, setSparkles] = useState<SparkleBurst[]>([]);
  const [giftClicks, setGiftClicks] = useState(0);

  const spawnSparkles = (clientX: number, clientY: number) => {
    const palette = ['#fbbf24', '#0095d9', '#dc1e83', '#12a150', '#f48221'];
    const now = Date.now();
    const burst: SparkleBurst[] = Array.from({ length: 10 }, (_, i) => {
      const ang = (i / 10) * Math.PI * 2;
      const dist = 26 + Math.random() * 32;
      return {
        id: now + i,
        x: clientX,
        y: clientY,
        color: palette[i % palette.length],
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist,
      };
    });
    setSparkles((prev) => [...prev.slice(-20), ...burst]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id < now || s.id > now + 10));
    }, 650);
  };

  const handleSantaInteraction = (e: React.MouseEvent) => {
    spawnSparkles(e.clientX, e.clientY);
    setGiftClicks((c) => c + 1);
    setModalOpen(true);
  };

  if (!active) return null;

  const fogBlurPx = Math.max(0, ((100 - clarityPct) / 100) * 6.5);
  const glareOpacity = Math.max(0, (100 - clarityPct) / 100) * 0.55;
  const huntComplete = foundLetters.length === 3;

  return (
    <>
      {/* 1. Gentle Multi-Layer Snowfall */}
      <SnowfallCanvas active={active} />

      {/* 2. Flying Santa & Reindeer Sleigh Gliding Across the Sky */}
      <div
        aria-hidden="false"
        className="pointer-events-none fixed inset-x-0 top-[74px] z-30 overflow-hidden h-28"
      >
        <div className="ve-sleigh-glide inline-block">
          <button
            type="button"
            onClick={handleSantaInteraction}
            title="Click Santa's Sleigh for Holiday Vision Games!"
            aria-label="Santa flying in his sleigh. Click to open Holiday Vision Hub."
            className="pointer-events-auto group relative flex items-center rounded-full px-1 py-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ve-blue"
          >
            <SantaSleighSvg />
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-ve-navy/90 px-2 py-0.5 text-[10px] font-bold text-amber-200 shadow-sm opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap">
              <Gift className="h-3 w-3 text-amber-300" />
              Tap Sleigh
            </span>
          </button>
        </div>
      </div>

      {/* 3. Walking Santa Along the Bottom Snow Rim */}
      <div className="pointer-events-none fixed inset-x-0 bottom-[54px] md:bottom-0 z-30 overflow-hidden h-28">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2.5 bg-gradient-to-t from-sky-100/90 via-white/80 to-transparent"
        />
        <div className="ve-santa-patrol absolute bottom-0 left-0">
          <button
            type="button"
            onClick={handleSantaInteraction}
            title="Click Santa for Holiday Eye-Care Games!"
            aria-label="Walking Santa carrying optical gifts. Click to open Holiday Vision Hub."
            className="pointer-events-auto ve-santa-bob group flex items-end gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ve-blue rounded-lg"
          >
            <WalkingSantaSvg />
          </button>
        </div>
      </div>

      {/* 4. Festive Sparkle Bursts on Click */}
      {sparkles.map((sp) => (
        <span
          key={sp.id}
          aria-hidden="true"
          style={{
            left: sp.x + sp.dx,
            top: sp.y + sp.dy,
            backgroundColor: sp.color,
          }}
          className="pointer-events-none fixed z-50 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-sm transition-all duration-500 animate-ping"
        />
      ))}

      {/* 5. Interactive "Santa's Holiday Vision Hub" Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Santa's Holiday Vision Hub"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-ve-border bg-white p-5 sm:p-7 shadow-2xl space-y-5">
            <button
              type="button"
              aria-label="Close holiday modal"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-ve-border bg-ve-surface text-ve-ink hover:bg-ve-blue-soft cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-1.5 pr-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-bold text-red-700">
                <Snowflake className="h-3.5 w-3.5 text-sky-600" />
                Visual Eyez Holiday Special ·{' '}
                {giftClicks > 1 ? `${giftClicks} Sleigh Taps!` : 'Merry Christmas'}
              </span>
              <h2 className="font-display text-2xl font-extrabold text-ve-navy">
                Santa’s Holiday Vision Lab
              </h2>
            </div>

            {/* 3 Interactive Holiday Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-ve-border pb-3">
              <button
                type="button"
                onClick={() => setModalTab('reflex')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                  modalTab === 'reflex'
                    ? 'border-ve-navy bg-ve-navy text-white'
                    : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue'
                }`}
              >
                <Snowflake className="h-3.5 w-3.5 text-sky-300" />
                <span>Snowflake Reflex (15s)</span>
              </button>
              <button
                type="button"
                onClick={() => setModalTab('glare')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                  modalTab === 'glare'
                    ? 'border-ve-navy bg-ve-navy text-white'
                    : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Winter Night Glare</span>
              </button>
              <button
                type="button"
                onClick={() => setModalTab('hunt')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                  modalTab === 'hunt'
                    ? 'border-ve-navy bg-ve-navy text-white'
                    : 'border-ve-border bg-ve-surface text-ve-ink hover:border-ve-blue'
                }`}
              >
                <Gift className="h-3.5 w-3.5 text-amber-500" />
                <span>Gift Hunt ({foundLetters.length}/3)</span>
              </button>
            </div>

            {modalTab === 'reflex' && (
              <SnowflakeReflexChallenge
                onNavigate={onNavigate}
                onAfterNavigate={() => setModalOpen(false)}
              />
            )}

            {modalTab === 'glare' && (
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-ve-ink-muted">
                  Slide to adjust anti-glare &amp; crisp night optics so Santa spots every rooftop clearly through winter mist.
                </p>

                <div className="relative overflow-hidden rounded-2xl border border-ve-border bg-gradient-to-b from-[#071830] via-[#0b2545] to-[#133b6b] p-6 text-white min-h-[170px] flex flex-col justify-between">
                  <div
                    className="transition-all duration-150 space-y-3 select-none"
                    style={{ filter: `blur(${fogBlurPx.toFixed(1)}px)` }}
                  >
                    <div className="flex items-center justify-between text-xs text-sky-200">
                      <span className="font-semibold flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                        North Pole Approach · 6/6 Night Clarity
                      </span>
                      <span className="font-mono font-bold text-amber-300 tabular-nums">
                        {clarityPct}% Clear
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-2">
                      <div className="space-y-1">
                        <p className="font-display text-xl sm:text-2xl font-extrabold tracking-wide">
                          RUNWAY CLEAR · 6/6
                        </p>
                        <p className="text-xs text-sky-100/90">
                          {clarityPct >= 80
                            ? 'Crisp contrast! Zero headlight or winter-fog halos.'
                            : 'Notice how uncorrected astigmatism and fog blur distant beacons.'}
                        </p>
                      </div>
                      <div className="shrink-0 rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-center font-mono text-xs leading-tight">
                        <p className="font-bold text-base">E</p>
                        <p>F P</p>
                        <p className="text-[10px] text-sky-200">T O Z</p>
                      </div>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-sky-100/50 via-white/30 to-amber-100/40 transition-opacity duration-150"
                    style={{ opacity: glareOpacity }}
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between font-semibold">
                    <label htmlFor="santa-clarity-slider" className="text-ve-ink flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-ve-blue-dark" />
                      <span>Night Optics &amp; Anti-Glare Clarity</span>
                    </label>
                    <span className="text-ve-blue-dark font-bold tabular-nums">{clarityPct}%</span>
                  </div>
                  <input
                    id="santa-clarity-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={clarityPct}
                    onChange={(e) => setClarityPct(Number(e.target.value))}
                    className="w-full accent-[#0b2545] cursor-pointer"
                  />
                </div>
              </div>
            )}

            {modalTab === 'hunt' && (
              <div className="rounded-2xl border border-ve-border bg-ve-surface p-5 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-ve-navy">
                    Santa’s Eye-Chart Gift Hunt (E · F · P)
                  </h3>
                  <p className="text-xs sm:text-sm text-ve-ink-muted">
                    Spot the 3 tiny Snellen gift ornaments hidden across the Visual Eyez <strong>Homepage</strong> to unlock your printable <strong>20-20-20 Winter Sight Champion</strong> certificate!
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {(['E', 'F', 'P'] as const).map((ltr) => {
                    const found = foundLetters.includes(ltr);
                    return (
                      <div
                        key={ltr}
                        className={`rounded-xl border p-3 text-center space-y-1 ${
                          found
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-ve-border bg-white text-slate-400'
                        }`}
                      >
                        <p className="font-mono text-2xl font-extrabold">{ltr}</p>
                        <p className="text-[11px] font-bold flex items-center justify-center gap-1">
                          {found && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                          <span>{found ? 'Spotted!' : 'Hidden on Home'}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModalOpen(false);
                      onNavigate('/');
                    }}
                    className="rounded-full border border-ve-border bg-white px-4 py-2 text-xs font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
                  >
                    Go Spot Letters on Home →
                  </button>

                  {huntComplete && (
                    <button
                      type="button"
                      onClick={() => {
                        setModalOpen(false);
                        onOpenCertificate();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-white hover:bg-amber-600 cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5" />
                      <span>Open Champion Certificate</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ve-border pt-3">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onNavigate('/vision-playground');
                }}
                className="rounded-full border border-ve-border bg-ve-surface px-4 py-2 text-xs font-semibold text-ve-navy hover:bg-ve-blue-soft cursor-pointer"
              >
                Explore Vision Playground
              </button>
              <ShimmerButton
                variant="primary"
                onClick={() => {
                  setModalOpen(false);
                  onNavigate('/appointment');
                }}
                className="rounded-full px-5 py-2 text-xs"
              >
                <span>Book Holiday Eye Check</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </ShimmerButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
