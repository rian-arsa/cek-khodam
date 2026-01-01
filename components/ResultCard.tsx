'use client';

import { KhodamResult } from '@/lib/khodam';
import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';

interface ResultCardProps {
    data: KhodamResult;
    onReset: () => void;
}

export default function ResultCard({ data, onReset }: ResultCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [downloading, setDownloading] = useState(false);

    const handleDownload = async () => {
        if (cardRef.current === null) {
            return;
        }

        setDownloading(true);

        try {
            const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 2 });
            const link = document.createElement('a');
            link.download = `khodam-${data.nama.replace(/\s+/g, '-').toLowerCase()}.png`;
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error('Failed to download image', err);
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto p-0 md:p-4 animate-fade-in">
            <div ref={cardRef} className="glass-panel rounded-3xl overflow-hidden relative p-4 md:p-12 text-center bg-black/40">

                {/* Subtle decorative glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-purple-500/20 rounded-full blur-[80px]"></div>

                <div className="relative z-10 space-y-8">
                    <div>
                        <p className="text-gray-400 text-sm tracking-[0.2em] uppercase mb-3">Mata Batin Melihat</p>
                        <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-purple-400 to-transparent mx-auto"></div>
                    </div>

                    <div className="space-y-2">
                        <p className="text-white/60 font-serif italic text-lg">{data.nama}</p>
                        <h2 className="text-4xl md:text-5xl font-mystic text-gold-gradient drop-shadow-lg leading-tight py-2">
                            {data.khodam}
                        </h2>
                    </div>

                    <div className="space-y-6 pt-4">
                        <div className="bg-black/40 rounded-xl p-6 border border-white/10 backdrop-blur-md shadow-inner">
                            <p className="text-purple-200 font-medium mb-2 font-serif tracking-wide">Sifat Dominan</p>
                            <p className="text-indigo-50 leading-relaxed">{data.sifat}</p>
                        </div>

                        {data.catatan && (
                            <div className="bg-black/40 rounded-xl p-6 border border-white/10 backdrop-blur-md shadow-inner">
                                <p className="text-blue-200 font-medium mb-2 font-serif tracking-wide">Pesan Semesta</p>
                                <p className="text-indigo-50 leading-relaxed italic">"{data.catatan}"</p>
                            </div>
                        )}
                    </div>

                    <div className="flex gap-4 justify-center pt-6 data-[downloading=true]:hidden" data-downloading={downloading}>
                        <button
                            onClick={onReset}
                            className="px-8 py-3 rounded-full border border-white/20 text-white/70 hover:bg-white/5 hover:text-white transition-all text-sm tracking-wider uppercase"
                        >
                            Cek Lagi
                        </button>
                        <button
                            onClick={handleDownload}
                            disabled={downloading}
                            className="px-8 py-3 rounded-full bg-indigo-600/80 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-all text-sm tracking-wider uppercase flex items-center gap-2 disabled:opacity-50"
                        >
                            {downloading ? 'Menyimpan...' : 'Simpan Gambar'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
