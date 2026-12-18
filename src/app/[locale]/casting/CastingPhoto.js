import Image from 'next/image';

// Foto 2:3 do casting. Sem foto, mostra o quadro de espera em cinza.
export default function CastingPhoto({ src, alt, sizes, priority = false, label = 'Foto 2:3' }) {
  return (
    <div className="relative w-full overflow-hidden bg-neutral-200" style={{ aspectRatio: '2 / 3' }}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-label uppercase tracking-[0.25em] text-[10px] text-neutral-500">{label}</span>
        </div>
      )}
    </div>
  );
}
