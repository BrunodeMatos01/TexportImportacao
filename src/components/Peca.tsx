import { dimensoes } from '@/data/catalogo';

type Props = {
  img: string;
  alt?: string;
  className?: string;
  prioridade?: boolean;
  /** Carrega logo, sem esperar chegar perto da tela (para peças que entram por animação). */
  cedo?: boolean;
};

/** Peça recortada (sem fundo), usada nas composições e animações. */
export function Peca({ img, alt = '', className = '', prioridade = false, cedo = false }: Props) {
  const { pw, ph } = dimensoes(img);
  return (
    <img
      src={`/img/pecas/${img}.webp`}
      width={pw}
      height={ph}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading={prioridade || cedo ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding="async"
      draggable={false}
      className={`peca ${className}`}
    />
  );
}

/** Foto de catálogo da peça. */
export function FotoProduto({ img, alt, className = '' }: { img: string; alt: string; className?: string }) {
  const { w, h } = dimensoes(img);
  return (
    <img
      src={`/img/produtos/${img}-480.webp`}
      srcSet={`/img/produtos/${img}-480.webp 480w, /img/produtos/${img}.webp 900w`}
      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 45vw"
      width={w}
      height={h}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={className}
    />
  );
}
