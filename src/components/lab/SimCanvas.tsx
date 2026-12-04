import React, { useEffect, useRef } from 'react';
import { SimEngineId, SimQuality } from '../../types';

export interface SimParams {
  // Physics / Electricity
  voltage: number;
  resistance: number;
  circuitMode: 'series' | 'parallel';
  bulbCount: number;
  switchClosed: boolean;
  // Projectile
  angle: number;
  speed: number;
  isFiring: boolean;
  // Optics
  incidentAngle: number;
  n1: number;
  n2: number;
  // Pendulum
  lengthM: number;
  massKg: number;
  // Chemistry
  phBase: number;
  dilution: number;
  matterState: 'solid' | 'liquid' | 'gas';
  tempK: number;
  // Math
  coefA: number;
  coefB: number;
  coefC: number;
  // Cell / Env
  cellType: 'plant' | 'animal';
  selectedOrganelle: string;
  solarIntensity: number;
  forestCover: number;
  // Balancer
  eqIndex: number;
  c1: number;
  c2: number;
  c3: number;
}

interface SimCanvasProps {
  engineId: SimEngineId;
  params: SimParams;
  quality: SimQuality;
  paused: boolean;
  onSelectOrganelle?: (org: string) => void;
  onTelemetry?: (text: string, fps: number) => void;
}

export const SimCanvas: React.FC<SimCanvasProps> = ({
  engineId,
  params,
  quality,
  paused,
  onSelectOrganelle,
  onTelemetry
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  const qualityRef = useRef(quality);
  qualityRef.current = quality;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsTimer = lastTime;
    let currentFps = 60;
    let simTime = 0;
    let docHidden = document.hidden;

    // Lightweight particle pool for States of Matter / Water Cycle / pH
    const maxParticles = quality === 'high' ? 42 : quality === 'balanced' ? 24 : 14;
    const particles = Array.from({ length: maxParticles }, (_, i) => ({
      x: 40 + ((i * 53) % 420),
      y: 40 + ((i * 37) % 190),
      vx: ((i % 2 === 0 ? 1 : -1) * (0.8 + (i % 4) * 0.4)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.4))
    }));

    const onVisChange = () => {
      docHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisChange);

    const targetFrameMs = quality === 'performance' ? 33 : quality === 'balanced' ? 20 : 16;

    const renderFrame = (now: number) => {
      animId = requestAnimationFrame(renderFrame);
      if (paused || docHidden) {
        lastTime = now;
        return;
      }

      const dtMs = now - lastTime;
      if (dtMs < targetFrameMs) return;
      lastTime = now;
      const dt = Math.min(dtMs / 1000, 0.05);
      simTime += dt;

      frameCount++;
      if (now - fpsTimer >= 600) {
        currentFps = Math.round((frameCount * 1000) / (now - fpsTimer));
        frameCount = 0;
        fpsTimer = now;
      }

      const W = canvas.width;
      const H = canvas.height;
      const p = paramsRef.current;
      const q = qualityRef.current;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#FBF9FF';
      ctx.fillRect(0, 0, W, H);

      let telemetry = '';

      if (engineId === 'ohms_law') {
        const I = p.voltage / Math.max(0.5, p.resistance);
        telemetry = `V = ${p.voltage.toFixed(1)} V | R = ${p.resistance.toFixed(1)} Ω | I = ${I.toFixed(2)} A`;

        // Circuit loop
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(70, 50, W - 140, H - 100, 18);
        ctx.stroke();

        // Moving electrons proportional to current I
        const dotCount = q === 'performance' ? 8 : 16;
        const speed = I * 26;
        const perimeter = 2 * (W - 140 + H - 100);
        for (let i = 0; i < dotCount; i++) {
          const dist = ((simTime * speed + (i * perimeter) / dotCount) % perimeter);
          let ex = 70;
          let ey = 50;
          const rw = W - 140;
          const rh = H - 100;
          if (dist < rw) {
            ex = 70 + dist;
            ey = 50;
          } else if (dist < rw + rh) {
            ex = 70 + rw;
            ey = 50 + (dist - rw);
          } else if (dist < 2 * rw + rh) {
            ex = 70 + rw - (dist - rw - rh);
            ey = 50 + rh;
          } else {
            ex = 70;
            ey = 50 + rh - (dist - 2 * rw - rh);
          }
          ctx.fillStyle = '#7C3AED';
          ctx.beginPath();
          ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Battery Box
        ctx.fillStyle = '#FFF099';
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(40, H / 2 - 28, 60, 56, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#121216';
        ctx.font = 'bold 13px sans-serif';
        ctx.fillText(`${p.voltage.toFixed(1)}V`, 52, H / 2 + 5);

        // Resistor Box
        ctx.fillStyle = '#E6D4FF';
        ctx.beginPath();
        ctx.roundRect(W / 2 - 55, 28, 110, 42, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#121216';
        ctx.fillText(`R = ${p.resistance.toFixed(1)} Ω`, W / 2 - 36, 54);

        // Ammeter Dial
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(W - 70, H / 2, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const needleAngle = -Math.PI + Math.min(1, I / 6) * Math.PI;
        ctx.strokeStyle = '#EC4899';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(W - 70, H / 2 + 6);
        ctx.lineTo(W - 70 + Math.cos(needleAngle) * 20, H / 2 + 6 + Math.sin(needleAngle) * 20);
        ctx.stroke();
        ctx.fillStyle = '#121216';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText(`${I.toFixed(2)}A`, W - 87, H / 2 + 22);
      } else if (engineId === 'circuit_builder') {
        const bulbR = 10;
        const eqR = p.circuitMode === 'series' ? p.bulbCount * bulbR : bulbR / p.bulbCount;
        const totalI = p.switchClosed ? p.voltage / eqR : 0;
        const perBulbPower = p.switchClosed
          ? p.circuitMode === 'series'
            ? (totalI * totalI * bulbR)
            : ((p.voltage * p.voltage) / bulbR)
          : 0;
        const brightness = Math.min(1, perBulbPower / 14.4);
        telemetry = `${p.circuitMode.toUpperCase()} | Switch: ${p.switchClosed ? 'ON' : 'OFF'} | Total I = ${totalI.toFixed(2)} A`;

        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 3.5;
        if (p.circuitMode === 'series') {
          ctx.beginPath();
          ctx.roundRect(65, 60, W - 130, H - 120, 16);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.roundRect(65, 50, W - 130, H - 100, 16);
          ctx.stroke();
          for (let b = 1; b < p.bulbCount; b++) {
            const y = 50 + (b * (H - 100)) / p.bulbCount;
            ctx.beginPath();
            ctx.moveTo(65, y);
            ctx.lineTo(W - 65, y);
            ctx.stroke();
          }
        }

        // Draw Bulbs
        for (let b = 0; b < p.bulbCount; b++) {
          const bx = p.circuitMode === 'series' ? 150 + b * ((W - 260) / Math.max(1, p.bulbCount - 1 || 1)) : W / 2;
          const by = p.circuitMode === 'series' ? 60 : 50 + (b * (H - 100)) / p.bulbCount;
          if (p.switchClosed && q !== 'performance') {
            ctx.fillStyle = `rgba(250, 204, 21, ${0.15 + brightness * 0.55})`;
            ctx.beginPath();
            ctx.arc(bx, by, 26 + brightness * 14, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = p.switchClosed ? `rgba(253, 224, 71, ${0.4 + brightness * 0.6})` : '#E5E7EB';
          ctx.strokeStyle = '#121216';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(bx, by, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#121216';
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText(`B${b + 1}`, bx - 7, by + 4);
        }

        // Battery
        ctx.fillStyle = '#E6D4FF';
        ctx.beginPath();
        ctx.roundRect(38, H / 2 - 24, 54, 48, 10);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#121216';
        ctx.fillText(`${p.voltage}V`, 52, H / 2 + 4);
      } else if (engineId === 'projectile_motion') {
        const rad = (p.angle * Math.PI) / 180;
        const g = 9.8;
        const vx = p.speed * Math.cos(rad);
        const vy = p.speed * Math.sin(rad);
        const tFlight = (2 * vy) / g;
        const maxH = (vy * vy) / (2 * g);
        const range = vx * tFlight;
        telemetry = `Range = ${range.toFixed(1)} m | Max Height = ${maxH.toFixed(1)} m | Flight = ${tFlight.toFixed(2)} s`;

        const groundY = H - 35;
        ctx.strokeStyle = '#86EFAC';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(20, groundY);
        ctx.lineTo(W - 20, groundY);
        ctx.stroke();

        // Scale to canvas
        const scale = Math.min((W - 80) / 130, (H - 70) / 65);
        ctx.strokeStyle = '#B983FF';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let t = 0; t <= tFlight; t += tFlight / 40) {
          const px = 45 + vx * t * scale;
          const py = groundY - (vy * t - 0.5 * g * t * t) * scale;
          if (t === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Animated ball
        const curT = p.isFiring ? (simTime * 1.4) % tFlight : 0;
        const bx = 45 + vx * curT * scale;
        const by = groundY - (vy * curT - 0.5 * g * curT * curT) * scale;
        ctx.fillStyle = '#F59E0B';
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (engineId === 'refraction_optics') {
        const th1 = (p.incidentAngle * Math.PI) / 180;
        const sinTh2 = (p.n1 / p.n2) * Math.sin(th1);
        const tir = sinTh2 > 1;
        const th2 = tir ? 0 : Math.asin(sinTh2);
        const deg2 = ((th2 * 180) / Math.PI).toFixed(1);
        telemetry = tir
          ? `Total Internal Reflection! θ₁ = ${p.incidentAngle}°`
          : `θ₁ = ${p.incidentAngle}° | θ₂ = ${deg2}° (n₁=${p.n1}, n₂=${p.n2})`;

        const cy = H / 2;
        const cx = W / 2;
        ctx.fillStyle = p.n1 > 1.2 ? 'rgba(185,131,255,0.22)' : '#FBF9FF';
        ctx.fillRect(0, 0, W, cy);
        ctx.fillStyle = p.n2 > 1.4 ? 'rgba(139,92,246,0.32)' : p.n2 > 1.1 ? 'rgba(96,165,250,0.26)' : '#FBF9FF';
        ctx.fillRect(0, cy, W, H - cy);

        // Normal line
        ctx.strokeStyle = '#9CA3AF';
        ctx.setLineDash([5, 5]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, 15);
        ctx.lineTo(cx, H - 15);
        ctx.stroke();
        ctx.setLineDash([]);

        // Incident Ray
        const rLen = 115;
        ctx.strokeStyle = '#EC4899';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx - Math.sin(th1) * rLen, cy - Math.cos(th1) * rLen);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Reflected Ray
        ctx.strokeStyle = tir ? '#EC4899' : 'rgba(236,72,153,0.35)';
        ctx.lineWidth = tir ? 3.5 : 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(th1) * rLen, cy - Math.cos(th1) * rLen);
        ctx.stroke();

        if (!tir) {
          ctx.strokeStyle = '#7C3AED';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.sin(th2) * rLen, cy + Math.cos(th2) * rLen);
          ctx.stroke();
        }
      } else if (engineId === 'pendulum_shm') {
        const g = 9.8;
        const T = 2 * Math.PI * Math.sqrt(p.lengthM / g);
        const omega = (2 * Math.PI) / T;
        const theta = 0.42 * Math.cos(omega * simTime);
        telemetry = `Length L = ${p.lengthM.toFixed(2)} m | Mass = ${p.massKg} kg | Period T = ${T.toFixed(2)} s`;

        const px = W / 2;
        const py = 28;
        const pixLen = 70 + p.lengthM * 62;
        const bx = px + Math.sin(theta) * pixLen;
        const by = py + Math.cos(theta) * pixLen;

        ctx.fillStyle = '#121216';
        ctx.fillRect(px - 50, py - 8, 100, 10);
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(bx, by);
        ctx.stroke();

        ctx.fillStyle = '#B983FF';
        ctx.beginPath();
        ctx.arc(bx, by, 10 + p.massKg * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (engineId === 'ph_scale') {
        const effectivePH = p.phBase < 7
          ? Math.min(7, p.phBase + p.dilution * 0.25)
          : p.phBase > 7
          ? Math.max(7, p.phBase - p.dilution * 0.25)
          : 7;
        const hue = effectivePH < 7 ? 0 + effectivePH * 15 : 120 + (effectivePH - 7) * 20;
        telemetry = `pH = ${effectivePH.toFixed(2)} (${effectivePH < 6.8 ? 'Acidic' : effectivePH > 7.2 ? 'Basic' : 'Neutral'}) | Dilution: ${p.dilution}x`;

        // Beaker
        ctx.fillStyle = `hsla(${hue}, 80%, 72%, 0.65)`;
        ctx.beginPath();
        ctx.roundRect(W / 2 - 80, 65, 160, 160, [0, 0, 24, 24]);
        ctx.fill();
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Ions inside beaker
        const ionCount = Math.min(particles.length, q === 'performance' ? 10 : 20);
        for (let i = 0; i < ionCount; i++) {
          const ix = W / 2 - 65 + ((i * 31 + simTime * 25) % 130);
          const iy = 85 + ((i * 23 + Math.sin(simTime + i) * 12) % 120);
          const isH = i / ionCount < (14 - effectivePH) / 14;
          ctx.fillStyle = isH ? '#EF4444' : '#3B82F6';
          ctx.beginPath();
          ctx.arc(ix, iy, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#121216';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText(`pH ${effectivePH.toFixed(1)}`, W / 2 - 26, 52);
      } else if (engineId === 'states_of_matter') {
        const speedFactor = (p.tempK / 200) * (p.matterState === 'solid' ? 0.25 : p.matterState === 'liquid' ? 1.0 : 2.2);
        telemetry = `State: ${p.matterState.toUpperCase()} | Temp: ${p.tempK} K | Particles: ${particles.length}`;

        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 3;
        ctx.strokeRect(50, 25, W - 100, H - 50);

        particles.forEach((pt, idx) => {
          if (p.matterState === 'solid') {
            const cols = 6;
            const gx = W / 2 - 75 + (idx % cols) * 28;
            const gy = H - 55 - Math.floor(idx / cols) * 26;
            const jx = Math.sin(simTime * 14 + idx) * (speedFactor * 4);
            const jy = Math.cos(simTime * 14 + idx) * (speedFactor * 4);
            ctx.fillStyle = '#7C3AED';
            ctx.beginPath();
            ctx.arc(gx + jx, gy + jy, 8, 0, Math.PI * 2);
            ctx.fill();
          } else {
            pt.x += pt.vx * speedFactor * 2.2;
            pt.y += pt.vy * speedFactor * 2.2;
            const minY = p.matterState === 'liquid' ? H / 2 : 35;
            if (pt.x < 60 || pt.x > W - 60) pt.vx *= -1;
            if (pt.y < minY || pt.y > H - 35) pt.vy *= -1;
            pt.x = Math.max(60, Math.min(W - 60, pt.x));
            pt.y = Math.max(minY, Math.min(H - 35, pt.y));
            ctx.fillStyle = p.matterState === 'liquid' ? '#3B82F6' : '#EC4899';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 7.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      } else if (engineId === 'quadratic_grapher') {
        const a = p.coefA || 0.2;
        const b = p.coefB;
        const c = p.coefC;
        const D = b * b - 4 * a * c;
        telemetry = `y = ${a.toFixed(1)}x² + ${b}x + ${c} | Discriminant D = ${D.toFixed(1)}`;

        const ox = W / 2;
        const oy = H / 2;
        const sc = 18;
        ctx.strokeStyle = '#D1D5DB';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(20, oy);
        ctx.lineTo(W - 20, oy);
        ctx.moveTo(ox, 15);
        ctx.lineTo(ox, H - 15);
        ctx.stroke();

        ctx.strokeStyle = '#7C3AED';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let px = -12; px <= 12; px += 0.2) {
          const py = a * px * px + b * px + c;
          const sx = ox + px * sc;
          const sy = oy - py * sc;
          if (px === -12) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();

        if (D >= 0) {
          const r1 = (-b + Math.sqrt(D)) / (2 * a);
          const r2 = (-b - Math.sqrt(D)) / (2 * a);
          [r1, r2].forEach((r) => {
            ctx.fillStyle = '#F59E0B';
            ctx.beginPath();
            ctx.arc(ox + r * sc, oy, 6, 0, Math.PI * 2);
            ctx.fill();
          });
        }
      } else if (engineId === 'cell_explorer') {
        telemetry = `Inspecting: ${p.cellType.toUpperCase()} CELL • Selected: ${p.selectedOrganelle}`;
        const cx = W / 2;
        const cy = H / 2;
        if (p.cellType === 'plant') {
          ctx.fillStyle = '#DCFCE7';
          ctx.strokeStyle = '#15803D';
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.roundRect(cx - 140, cy - 85, 280, 170, 28);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = '#FEF3C7';
          ctx.strokeStyle = '#121216';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 135, 85, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        // Nucleus
        ctx.fillStyle = p.selectedOrganelle === 'Nucleus' ? '#9333EA' : '#C084FC';
        ctx.beginPath();
        ctx.arc(cx - 35, cy, 30, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Nucleus', cx - 56, cy + 4);

        // Mitochondria
        ctx.fillStyle = p.selectedOrganelle === 'Mitochondria' ? '#DB2777' : '#F472B6';
        ctx.beginPath();
        ctx.ellipse(cx + 60, cy - 30, 26, 13, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#121216';
        ctx.fillText('Mitochondria', cx + 26, cy - 48);

        if (p.cellType === 'plant') {
          ctx.fillStyle = p.selectedOrganelle === 'Chloroplast' ? '#16A34A' : '#4ADE80';
          ctx.beginPath();
          ctx.ellipse(cx + 55, cy + 38, 24, 12, -0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#121216';
          ctx.fillText('Chloroplast', cx + 24, cy + 62);
        }
      } else if (engineId === 'water_cycle') {
        const evapRate = Math.round((p.solarIntensity * 0.8 + p.forestCover * 0.4) / 1.2);
        telemetry = `Solar: ${p.solarIntensity}% | Forest: ${p.forestCover}% | Precipitation Index: ${evapRate}%`;

        // Sun
        ctx.fillStyle = '#FACC15';
        ctx.beginPath();
        ctx.arc(70, 50, 18 + p.solarIntensity * 0.12, 0, Math.PI * 2);
        ctx.fill();
        // Ocean
        ctx.fillStyle = '#60A5FA';
        ctx.fillRect(20, H - 55, W / 2 - 20, 35);
        // Land + Trees
        ctx.fillStyle = '#86EFAC';
        ctx.fillRect(W / 2, H - 65, W / 2 - 20, 45);
        // Cloud
        ctx.fillStyle = '#E5E7EB';
        ctx.beginPath();
        ctx.arc(W / 2 + 40, 62, 24, 0, Math.PI * 2);
        ctx.arc(W / 2 + 68, 60, 28, 0, Math.PI * 2);
        ctx.arc(W / 2 + 95, 65, 20, 0, Math.PI * 2);
        ctx.fill();

        // Rain drops
        const drops = q === 'performance' ? 6 : 14;
        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 2;
        for (let i = 0; i < drops; i++) {
          const rx = W / 2 + 25 + (i * 80) / drops;
          const ry = 85 + ((simTime * (40 + evapRate) + i * 19) % (H - 150));
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 2, ry + 8);
          ctx.stroke();
        }
      } else {
        // equation_balancer
        const equations = [
          { lhs: [2, 1], rhs: [2], label: `${p.c1} H₂ + ${p.c2} O₂ → ${p.c3} H₂O` },
          { lhs: [1, 3], rhs: [2], label: `${p.c1} N₂ + ${p.c2} H₂ → ${p.c3} NH₃` }
        ];
        const eq = equations[p.eqIndex % equations.length];
        const balanced = p.c1 === eq.lhs[0] && p.c2 === eq.lhs[1] && p.c3 === eq.rhs[0];
        telemetry = `${eq.label} • ${balanced ? 'BALANCED ✓' : 'Adjust Coefficients'}`;

        ctx.fillStyle = balanced ? '#DCFCE7' : '#FEF3C7';
        ctx.beginPath();
        ctx.roundRect(40, 40, W - 80, H - 80, 20);
        ctx.fill();
        ctx.strokeStyle = '#121216';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = '#121216';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(eq.label, W / 2 - 110, H / 2 - 10);
        ctx.font = 'bold 14px sans-serif';
        ctx.fillStyle = balanced ? '#15803D' : '#B45309';
        ctx.fillText(balanced ? 'Mass Conserved! Left Atoms = Right Atoms' : 'Atoms Not Yet Equal', W / 2 - 125, H / 2 + 28);
      }

      if (onTelemetry) onTelemetry(telemetry, currentFps);
    };

    animId = requestAnimationFrame(renderFrame);
    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [engineId, quality, paused, onTelemetry]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (engineId !== 'cell_explorer' || !onSelectOrganelle) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * e.currentTarget.width;
    const cx = e.currentTarget.width / 2;
    if (x < cx) onSelectOrganelle('Nucleus');
    else onSelectOrganelle(e.clientY - rect.top > rect.height / 2 ? 'Chloroplast' : 'Mitochondria');
  };

  return (
    <canvas
      ref={canvasRef}
      width={480}
      height={260}
      onClick={handleCanvasClick}
      className="w-full h-auto rounded-[22px] border border-[#E6D4FF] bg-[#FBF9FF] cursor-pointer touch-manipulation"
    />
  );
};
