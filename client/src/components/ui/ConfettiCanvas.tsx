import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiCanvasProps { onComplete?: () => void; }
export default function ConfettiCanvas({ onComplete }: ConfettiCanvasProps) {
  useEffect(() => {
    const duration = 2000;
    const end = Date.now() + duration;
    const colors = ['#58CC02', '#FFD900', '#1CB0F6', '#FF9600', '#CE82FF'];

    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors });
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
      else onComplete?.();
    };
    frame();
  }, [onComplete]);
  return null;
}
