type Props = {
  className?: string;
  /** Mostra números e um marcador dourado no anel, para o giro ficar bem visível. */
  graduado?: boolean;
};

/** Mostrador técnico: anel fino com marcações, usado atrás das peças. */
export function Mostrador({ className = '', graduado = false }: Props) {
  const marcas = Array.from({ length: 120 }, (_, i) => i);
  const numeros = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 400 400" fill="none" className={className} aria-hidden>
      <circle cx="200" cy="200" r="198" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.28" />
      <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="1 5" opacity="0.35" />
      <g stroke="currentColor" strokeWidth="1">
        {marcas.map((i) => {
          const longa = i % 10 === 0;
          const media = i % 5 === 0;
          return (
            <line
              key={i}
              x1="200"
              y1="2"
              x2="200"
              y2={longa ? 16 : media ? 11 : 7}
              vectorEffect="non-scaling-stroke"
              opacity={longa ? 0.6 : 0.28}
              transform={`rotate(${i * 3} 200 200)`}
            />
          );
        })}
      </g>
      {graduado && (
        <>
          <g fill="currentColor" opacity="0.5" fontSize="7" fontFamily="var(--font-mono)" textAnchor="middle">
            {numeros.map((n) => (
              <text key={n} x="200" y="30" transform={`rotate(${n} 200 200)`}>
                {String(n).padStart(3, '0')}
              </text>
            ))}
          </g>
          {/* Marcador dourado: é ele que mostra o quanto a roda já girou. */}
          <g transform="rotate(0 200 200)">
            <circle cx="200" cy="2" r="4.5" fill="var(--color-bronze)" />
            <line x1="200" y1="8" x2="200" y2="40" stroke="var(--color-bronze)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </g>
          <circle cx="200" cy="398" r="3" fill="none" stroke="var(--color-bronze)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </>
      )}
      <path d="M200 186v28M186 200h28" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.45" />
    </svg>
  );
}
