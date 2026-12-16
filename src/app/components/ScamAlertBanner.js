"use client";

import React, { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { track } from '@/components/analytics/Tracking';

/**
 * Popup de alerta — golpe de uso indevido do nome House Mazzutti ("Falso Holofote").
 * Branco, minimalista, tipografia preta, ícone de alerta piscando.
 * Abre na home 3s após o início da rolagem; fechado, só volta na próxima sessão do navegador.
 */
const ARTICLE_HREF = '/blog/alerta-golpe-nome-house-mazzutti';
const STORAGE_KEY = 'hm-scam-alert-closed';

const COPY = {
    pt: {
        eyebrow: 'Alerta de golpe',
        title: 'Estamos sendo vítimas de um golpe.',
        lead: 'E não queremos que você passe por isso também.',
        body: 'Não confie em pessoas que estão utilizando nosso nome para vender produtos e serviços.',
        cta: 'Clique aqui para saber mais',
        close: 'Fechar alerta',
    },
    en: {
        eyebrow: 'Scam alert',
        title: 'We are being targeted by a scam.',
        lead: 'And we don’t want you to go through it too.',
        body: 'Do not trust people who are using our name to sell products and services.',
        cta: 'Click here to learn more',
        close: 'Close alert',
    },
    es: {
        eyebrow: 'Alerta de estafa',
        title: 'Estamos siendo víctimas de una estafa.',
        lead: 'Y no queremos que tú también pases por esto.',
        body: 'No confíes en personas que están usando nuestro nombre para vender productos y servicios.',
        cta: 'Haz clic aquí para saber más',
        close: 'Cerrar alerta',
    },
};

function AlertIcon() {
    return (
        <svg className="hm-alert-blink" width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3 2 20.5h20L12 3Z" stroke="#000" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M12 10v5" stroke="#000" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="12" cy="17.6" r="0.85" fill="#000" />
        </svg>
    );
}

export default function ScamAlertBanner() {
    const locale = useLocale();
    const c = COPY[locale] || COPY.pt;
    const [open, setOpen] = useState(false);
    const closeRef = useRef(null);

    useEffect(() => {
        let closed = false;
        try { closed = sessionStorage.getItem(STORAGE_KEY) === '1'; } catch {}
        if (closed) return;
        // Abre 3s depois que a pessoa começa a rolar a página.
        let t;
        const onScroll = () => {
            window.removeEventListener('scroll', onScroll);
            t = setTimeout(() => setOpen(true), 3000);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => { window.removeEventListener('scroll', onScroll); clearTimeout(t); };
    }, []);

    const close = () => {
        try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
        setOpen(false);
    };

    useEffect(() => {
        if (!open) return;
        closeRef.current?.focus();
        const onKey = (e) => { if (e.key === 'Escape') close(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open]);

    if (!open) return null;

    return (
        <div
            className="hm-alert-overlay fixed inset-0 z-[200] flex items-center justify-center px-4 bg-black/45"
            onClick={close}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="hm-alert-title"
                aria-describedby="hm-alert-body"
                onClick={(e) => e.stopPropagation()}
                className="hm-alert-card relative w-full max-w-[480px] bg-white text-black text-center px-8 py-12 md:px-12 md:py-14 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            >
                <button
                    ref={closeRef}
                    type="button"
                    onClick={close}
                    aria-label={c.close}
                    className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-black/50 hover:text-black transition-colors"
                >
                    <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M1 1l10 10M11 1 1 11" stroke="currentColor" strokeWidth="1.3" />
                    </svg>
                </button>

                <div className="flex justify-center mb-6"><AlertIcon /></div>

                <p className="font-label uppercase tracking-[0.3em] text-[10px] text-black/60 mb-4">{c.eyebrow}</p>

                <h2 id="hm-alert-title" className="font-label uppercase tracking-[0.12em] text-[18px] md:text-[20px] font-normal leading-snug mb-5">
                    {c.title}
                </h2>

                <div id="hm-alert-body" className="font-body text-[15px] leading-relaxed text-black/80 mb-9">
                    <p className="mb-2 text-black">{c.lead}</p>
                    <p>{c.body}</p>
                </div>

                <Link
                    href={ARTICLE_HREF}
                    onClick={() => { track('ViewContent', { content_name: 'Alerta de golpe — popup home' }); close(); }}
                    className="inline-block px-8 py-4 bg-black text-white font-label uppercase tracking-[0.25em] text-[11px] hover:bg-zinc-800 transition-colors no-underline"
                >
                    {c.cta}
                </Link>
            </div>

            <style>{`
                @keyframes hm-alert-blink { 0%, 55% { opacity: 1; } 60%, 95% { opacity: 0.12; } 100% { opacity: 1; } }
                .hm-alert-blink { animation: hm-alert-blink 1.2s steps(1, end) infinite; }
                @keyframes hm-alert-fade { from { opacity: 0; } to { opacity: 1; } }
                @keyframes hm-alert-rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
                .hm-alert-overlay { animation: hm-alert-fade .3s ease both; }
                .hm-alert-card { animation: hm-alert-rise .4s ease both; }
                @media (prefers-reduced-motion: reduce) {
                    .hm-alert-blink, .hm-alert-overlay, .hm-alert-card { animation: none; }
                }
            `}</style>
        </div>
    );
}
