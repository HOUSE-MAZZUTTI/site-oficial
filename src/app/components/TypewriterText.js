'use client';
import { useEffect, useRef, useState } from 'react';

// O texto completo fica sempre no HTML (buscadores, leitores de tela) e já ocupa
// seu espaço final: a animação só revela as letras, sem empurrar a página.
export default function TypewriterText({ text, delay = 0, speed = 22, className = '', tag: Tag = 'span' }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    setCount(0);
    setDone(false);
    clearTimeout(timerRef.current);
    clearTimeout(startRef.current);

    startRef.current = setTimeout(() => {
      let i = 0;
      const type = () => {
        if (i <= text.length) {
          setCount(i);
          i++;
          if (i <= text.length) timerRef.current = setTimeout(type, speed);
          else setDone(true);
        }
      };
      type();
    }, delay);

    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(startRef.current);
    };
  }, [text, delay, speed]);

  return (
    <Tag className={className}>
      {text.slice(0, count)}
      {!done && <span className="hmzt-cursor" aria-hidden="true" />}
      <span style={{ opacity: 0 }}>{text.slice(count)}</span>
    </Tag>
  );
}
