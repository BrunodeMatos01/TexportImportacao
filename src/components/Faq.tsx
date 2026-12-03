import { Mais } from './Icones';

export type Pergunta = { pergunta: string; resposta: string };

/** Perguntas frequentes. Usa <details>, então funciona mesmo sem JavaScript. */
export function Faq({ itens }: { itens: Pergunta[] }) {
  return (
    <ul className="border-t border-linha">
      {itens.map((item) => (
        <li key={item.pergunta} data-revelar className="border-b border-linha">
          <details className="group">
            <summary className="flex items-center justify-between gap-6 py-5 md:py-6">
              <h3 className="titulo-sm font-light">{item.pergunta}</h3>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-linha transition-transform duration-500 ease-saida group-open:rotate-45 group-open:border-bronze group-open:text-bronze">
                <Mais />
              </span>
            </summary>
            <p className="texto max-w-2xl pb-6">{item.resposta}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
