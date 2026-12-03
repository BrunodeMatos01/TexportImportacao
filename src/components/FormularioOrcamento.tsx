'use client';

import { useState } from 'react';
import Link from 'next/link';
import emailjs from '@emailjs/browser';
import { SITE } from '@/data/site';
import { MARCAS, descricaoCompleta, produtoPorId } from '@/data/catalogo';
import { comOrigem, lerOrigem, linkWhatsApp, mascaraTelefone } from '@/lib/contato';
import { evento } from '@/lib/medicao';
import { useOrcamento } from './Orcamento';
import { Certo, Seta, WhatsApp } from './Icones';

type Estado = 'parado' | 'enviando' | 'enviado' | 'erro';

type Props = {
  /** Mostra a lista de peças separadas (usado na página de orçamento). */
  comLista?: boolean;
  /** Onde o formulário está, para a medição. */
  local: string;
};

/**
 * Formulário de orçamento. Envia por e-mail (EmailJS, mesmo serviço do site antigo)
 * e, depois de enviado, oferece mandar a mesma mensagem pelo WhatsApp.
 */
export function FormularioOrcamento({ comLista = false, local }: Props) {
  const { itens, remover, limpar } = useOrcamento();
  const [estado, setEstado] = useState<Estado>('parado');
  const [telefone, setTelefone] = useState('');
  const [mensagemWhats, setMensagemWhats] = useState('');
  const [comecou, setComecou] = useState(false);

  const pecas = itens.map((id) => produtoPorId(id)).filter((p) => p !== undefined);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = new FormData(form);
    const campo = (nome: string) => String(dados.get(nome) ?? '').trim();

    // Campo-isca: gente de verdade não preenche. Robô preenche e é ignorado.
    if (campo('website')) {
      setEstado('enviado');
      return;
    }

    const nome = campo('nome');
    const empresa = campo('empresa');
    const maquina = campo('maquina');
    const mensagem = campo('mensagem');
    const origem = lerOrigem();
    const lista = pecas.map((p) => descricaoCompleta(p));

    const descricao = [
      mensagem,
      lista.length ? `Peças na lista:\n${lista.map((l) => `- ${l}`).join('\n')}` : '',
      empresa ? `Empresa: ${empresa}` : '',
      maquina ? `Máquina: ${maquina}` : '',
      origem ? `Como encontrou: ${origem.canal}` : '',
      origem ? `Página de entrada: ${origem.entrada}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    const whats = [
      `Olá! Sou ${nome}${empresa ? `, da ${empresa}` : ''}, e gostaria de um orçamento.`,
      maquina ? `Máquina: ${maquina}.` : '',
      mensagem,
      lista.length ? `Peças: ${lista.join('; ')}.` : '',
    ]
      .filter(Boolean)
      .join(' ');
    setMensagemWhats(whats);

    setEstado('enviando');
    try {
      await emailjs.send(
        SITE.emailjs.servico,
        SITE.emailjs.modelo,
        { nome, gmail: campo('email'), telefone: campo('telefone'), descricao },
        { publicKey: SITE.emailjs.chavePublica },
      );
      setEstado('enviado');
      evento('generate_lead', { local, pecas: lista.length });
      form.reset();
      setTelefone('');
      limpar();
    } catch {
      setEstado('erro');
    }
  }

  if (estado === 'enviado') {
    return (
      <div role="status" className="border border-linha bg-branco p-6 md:p-10">
        <span className="grid h-10 w-10 place-items-center rounded-full border border-bronze text-bronze">
          <Certo />
        </span>
        <h3 className="titulo titulo-md mt-6">Pedido enviado.</h3>
        <p className="texto mt-3 max-w-md">
          Recebemos a sua mensagem e a nossa equipe vai responder. Se preferir adiantar, mande também pelo WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {mensagemWhats && (
            <a
              href={linkWhatsApp(comOrigem(mensagemWhats))}
              onClick={() => evento('whatsapp_click', { local: `${local}-pos-envio` })}
              target="_blank"
              rel="noopener noreferrer"
              className="botao"
            >
              <WhatsApp /> Enviar pelo WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setEstado('parado')} className="botao botao-linha text-tinta">
            Novo pedido
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={enviar}
      onFocus={() => {
        if (!comecou) {
          setComecou(true);
          evento('form_start', { local });
        }
      }}
      className="grid gap-x-8 gap-y-5 sm:grid-cols-2"
      noValidate={false}
    >
      {comLista && pecas.length > 0 && (
        <div className="sm:col-span-2">
          <p className="rotulo text-tinta-3">Peças na sua lista ({pecas.length})</p>
          <ul className="mt-3 border-t border-linha">
            {pecas.map((p) => (
              <li key={p.id} className="flex items-center gap-4 border-b border-linha py-2.5">
                <img
                  src={`/img/produtos/${p.img}-480.webp`}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 object-contain"
                />
                <span className="flex-1 text-[0.95rem] leading-snug">{descricaoCompleta(p)}</span>
                <button
                  type="button"
                  onClick={() => remover(p.id)}
                  className="rotulo cursor-pointer text-tinta-3 transition-colors hover:text-bronze"
                  aria-label={`Remover ${descricaoCompleta(p)} da lista`}
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {comLista && pecas.length === 0 && (
        <p className="texto sm:col-span-2">
          Sua lista está vazia. Você pode escrever a peça abaixo ou{' '}
          <Link href="/produtos/" className="link-fio text-tinta">
            escolher no catálogo
          </Link>
          .
        </p>
      )}

      <label className="block">
        <span className="rotulo text-tinta-3">Nome</span>
        <input className="campo" name="nome" autoComplete="name" required placeholder="Seu nome" />
      </label>
      <label className="block">
        <span className="rotulo text-tinta-3">Empresa</span>
        <input className="campo" name="empresa" autoComplete="organization" placeholder="Opcional" />
      </label>
      <label className="block">
        <span className="rotulo text-tinta-3">E-mail</span>
        <input className="campo" type="email" name="email" autoComplete="email" required placeholder="voce@empresa.com.br" />
      </label>
      <label className="block">
        <span className="rotulo text-tinta-3">Telefone ou WhatsApp</span>
        <input
          className="campo"
          type="tel"
          name="telefone"
          autoComplete="tel"
          inputMode="numeric"
          required
          minLength={14}
          placeholder="(47) 99999-8888"
          value={telefone}
          onChange={(e) => setTelefone(mascaraTelefone(e.target.value))}
        />
      </label>
      <label className="block sm:col-span-2">
        <span className="rotulo text-tinta-3">Marca da máquina</span>
        <select className="campo" name="maquina" defaultValue="">
          <option value="">Selecione (opcional)</option>
          {MARCAS.map((m) => (
            <option key={m.slug} value={m.nome}>
              {m.nome}
            </option>
          ))}
          <option value="Outra">Outra</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="rotulo text-tinta-3">Qual peça você precisa?</span>
        <textarea
          className="campo resize-y"
          name="mensagem"
          rows={3}
          required={pecas.length === 0}
          placeholder="Nome ou código da peça, modelo da máquina e quantidade"
        />
      </label>

      {/* Campo-isca contra robôs: fica fora da tela e fora da navegação por teclado. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Não preencha este campo
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="botao" disabled={estado === 'enviando'}>
          {estado === 'enviando' ? 'Enviando...' : 'Enviar pedido'} <Seta />
        </button>
        <p className="text-[0.8rem] leading-snug text-tinta-3 sm:max-w-xs sm:text-right">
          Usamos seus dados só para responder a este pedido.{' '}
          <Link href="/privacidade/" className="link-fio">
            Privacidade
          </Link>
        </p>
      </div>

      {estado === 'erro' && (
        <div role="alert" className="border border-bronze/50 bg-branco p-4 sm:col-span-2">
          <p className="text-[0.95rem]">
            Não foi possível enviar agora. Tente de novo ou mande a mesma mensagem pelo WhatsApp.
          </p>
          <a
            href={linkWhatsApp(comOrigem(mensagemWhats))}
            onClick={() => evento('whatsapp_click', { local: `${local}-erro` })}
            target="_blank"
            rel="noopener noreferrer"
            className="botao mt-3"
          >
            <WhatsApp /> Enviar pelo WhatsApp
          </a>
        </div>
      )}
    </form>
  );
}
