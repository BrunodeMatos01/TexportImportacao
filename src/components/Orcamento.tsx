'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { produtoPorId } from '@/data/catalogo';

type Contexto = {
  itens: string[];
  tem: (id: string) => boolean;
  alternar: (id: string) => void;
  remover: (id: string) => void;
  limpar: () => void;
};

const CHAVE = 'texport-orcamento';
const OrcamentoContexto = createContext<Contexto | null>(null);

/** Lista de peças que o visitante separou para pedir orçamento. */
export function OrcamentoProvider({ children }: { children: React.ReactNode }) {
  const [itens, setItens] = useState<string[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
      if (Array.isArray(salvo)) setItens(salvo.filter((id) => typeof id === 'string' && produtoPorId(id)));
    } catch {
      /* lista corrompida: começa vazia */
    }
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(CHAVE, JSON.stringify(itens));
    } catch {
      /* sem armazenamento: a lista vale só nesta página */
    }
  }, [itens, carregado]);

  const alternar = useCallback(
    (id: string) => setItens((atual) => (atual.includes(id) ? atual.filter((i) => i !== id) : [...atual, id])),
    [],
  );
  const remover = useCallback((id: string) => setItens((atual) => atual.filter((i) => i !== id)), []);
  const limpar = useCallback(() => setItens([]), []);

  const valor = useMemo<Contexto>(
    () => ({ itens, tem: (id) => itens.includes(id), alternar, remover, limpar }),
    [itens, alternar, remover, limpar],
  );

  return <OrcamentoContexto.Provider value={valor}>{children}</OrcamentoContexto.Provider>;
}

export function useOrcamento() {
  const ctx = useContext(OrcamentoContexto);
  if (!ctx) throw new Error('useOrcamento precisa estar dentro de OrcamentoProvider');
  return ctx;
}
