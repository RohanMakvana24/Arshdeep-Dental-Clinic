'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const Lanyard = dynamic(() => import('./Lanyard'), { ssr: false });

async function createPrints(member, accent) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  function label(text, y, size, color = '#092631') {
    ctx.fillStyle = color;
    ctx.font = `bold ${size}px Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(text, 320, y, 570);
  }
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 640, 900);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 640, 156);
  label('Arshdeep Dental Clinic', 120, 42, 'white');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(32, 185, 576, 440, 32);
  ctx.clip();
  ctx.fillStyle = '#f8eef2';
  ctx.fillRect(32, 185, 576, 440);
  label(member.initials, 454, 150, accent);
  if (member.img) {
    const photo = new Image();
    photo.src = member.img;
    try {
      await photo.decode();
      const scale = Math.max(576 / photo.width, 440 / photo.height);
      const width = photo.width * scale;
      const height = photo.height * scale;
      ctx.drawImage(photo, 320 - width / 2, 185 - (height - 440) * .16, width, height);
    } catch {
      // Initials remain visible if the portrait is unavailable.
    }
  }
  ctx.restore();
  label(member.name, 706, 56);
  label(member.role, 764, 35);
  label(member.kind.toUpperCase(), 847, 34, accent);
  const front = canvas.toDataURL('image/jpeg', .92);

  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 640, 900);
  label(member.initials, 300, 140, 'white');
  label(member.name, 418, 52, 'white');
  label(member.accentNote, 488, 35, 'white');
  label(member.langs.join(' · '), 642, 38, 'white');
  label(member.id, 805, 30, 'white');
  const back = canvas.toDataURL();

  canvas.width = 480;
  canvas.height = 80;
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 480, 80);
  ctx.fillStyle = 'white';
  ctx.font = 'bold 37px Arial';
  ctx.fillText('ARSHDEEP DENTAL', 42, 54);
  return { frontImage: front, backImage: back, strapImage: canvas.toDataURL() };
}

export default function DentistLanyard({ member }) {
  const host = useRef(null);
  const [prints, setPrints] = useState(null);
  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const accent = getComputedStyle(host.current).getPropertyValue('--lan').trim();
      createPrints(member, accent).then(result => {
        if (active) setPrints(result);
      });
    }, { rootMargin: '500px' });
    observer.observe(host.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [member]);

  return (
    <div className="dentist-lanyard" ref={host}>
      {prints && <Lanyard {...prints} size={.7} strapLength={.32} intro={false} breeze={0} />}
    </div>
  );
}
