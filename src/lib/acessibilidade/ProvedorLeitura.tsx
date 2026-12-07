import { useRouterState } from "@tanstack/react-router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { dividirEmFrases, escolherVoz, extrairTextoParaLeitura } from "./texto";

export type EstadoLeitura = "parado" | "lendo" | "pausado";

type Valor = {
  estado: EstadoLeitura;
  /** id da parte da página que está sendo lida. */
  idAtual: string | null;
  tituloAtual: string | null;
  /** Orientação mostrada quando o aparelho não consegue ler em voz alta. */
  aviso: string | null;
  ler: (idAlvo: string, titulo: string) => void;
  pausar: () => void;
  retomar: () => void;
  parar: () => void;
  fecharAviso: () => void;
};

const AVISO_SEM_VOZ =
  "Este navegador não oferece leitura em voz alta. Você pode usar o leitor de tela do próprio aparelho: TalkBack no Android ou VoiceOver no iPhone.";
const AVISO_ERRO = "Não foi possível fazer a leitura em voz alta neste aparelho.";

const Contexto = createContext<Valor | null>(null);

function obterSintetizador(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  const sintetizador = (window as { speechSynthesis?: SpeechSynthesis }).speechSynthesis;
  if (!sintetizador || typeof window.SpeechSynthesisUtterance === "undefined") return null;
  return sintetizador;
}

/**
 * Leitura em voz alta de uma parte da página por vez, com a voz do próprio navegador.
 * O texto é falado frase a frase: pausar guarda a frase atual e continuar recomeça nela,
 * o que funciona também nos celulares em que a pausa do navegador falha.
 */
export function ProvedorLeitura({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoLeitura>("parado");
  const [atual, setAtual] = useState<{ id: string; titulo: string } | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  const frases = useRef<string[]>([]);
  const indice = useRef(0);
  // Cada início, pausa ou parada muda a sessão; avisos de falas antigas são ignorados.
  const sessao = useRef(0);
  // Mantém as falas vivas: alguns navegadores as descartam antes de terminar.
  const falas = useRef<SpeechSynthesisUtterance[]>([]);
  const elemento = useRef<Element | null>(null);

  const limpar = useCallback(() => {
    sessao.current += 1;
    elemento.current?.removeAttribute("data-lendo");
    elemento.current = null;
    frases.current = [];
    falas.current = [];
    indice.current = 0;
    setEstado("parado");
    setAtual(null);
  }, []);

  const parar = useCallback(() => {
    obterSintetizador()?.cancel();
    limpar();
  }, [limpar]);

  const falarAPartirDe = useCallback(
    (primeira: number) => {
      const sintetizador = obterSintetizador();
      if (!sintetizador) return;
      sessao.current += 1;
      const estaSessao = sessao.current;
      sintetizador.cancel();
      const voz = escolherVoz(sintetizador.getVoices());
      const ultima = frases.current.length - 1;

      falas.current = frases.current.slice(primeira).map((frase, deslocamento) => {
        const posicao = primeira + deslocamento;
        const fala = new window.SpeechSynthesisUtterance(frase);
        fala.lang = "pt-BR";
        if (voz) fala.voice = voz;
        fala.rate = 0.95;
        fala.onstart = () => {
          if (sessao.current === estaSessao) indice.current = posicao;
        };
        fala.onend = () => {
          if (sessao.current === estaSessao && posicao === ultima) limpar();
        };
        fala.onerror = (evento) => {
          if (sessao.current !== estaSessao) return;
          if (evento.error === "canceled" || evento.error === "interrupted") return;
          limpar();
          setAviso(AVISO_ERRO);
        };
        return fala;
      });
      falas.current.forEach((fala) => sintetizador.speak(fala));
    },
    [limpar],
  );

  const ler = useCallback(
    (idAlvo: string, titulo: string) => {
      if (!obterSintetizador()) {
        setAviso(AVISO_SEM_VOZ);
        return;
      }
      const alvo = document.getElementById(idAlvo);
      if (!alvo) return;
      const lista = dividirEmFrases(extrairTextoParaLeitura(alvo));
      if (lista.length === 0) return;

      elemento.current?.removeAttribute("data-lendo");
      elemento.current = alvo;
      alvo.setAttribute("data-lendo", "true");
      frases.current = lista;
      indice.current = 0;
      setAviso(null);
      setAtual({ id: idAlvo, titulo });
      setEstado("lendo");
      falarAPartirDe(0);
    },
    [falarAPartirDe],
  );

  const pausar = useCallback(() => {
    sessao.current += 1;
    obterSintetizador()?.cancel();
    setEstado("pausado");
  }, []);

  const retomar = useCallback(() => {
    setEstado("lendo");
    falarAPartirDe(indice.current);
  }, [falarAPartirDe]);

  const fecharAviso = useCallback(() => setAviso(null), []);

  // A leitura para quando o visitante muda de página ou sai do site.
  const caminho = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => parar, [caminho, parar]);
  useEffect(() => {
    window.addEventListener("pagehide", parar);
    return () => window.removeEventListener("pagehide", parar);
  }, [parar]);

  const valor = useMemo(
    () => ({
      estado,
      idAtual: atual?.id ?? null,
      tituloAtual: atual?.titulo ?? null,
      aviso,
      ler,
      pausar,
      retomar,
      parar,
      fecharAviso,
    }),
    [estado, atual, aviso, ler, pausar, retomar, parar, fecharAviso],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useLeitura(): Valor {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useLeitura precisa estar dentro de ProvedorLeitura");
  return valor;
}
