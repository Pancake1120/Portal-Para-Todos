import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  CHAVE_PREFERENCIAS,
  NIVEL_PADRAO,
  PREFERENCIAS_PADRAO,
  aplicarPreferencias,
  aumentarNivel,
  diminuirNivel,
  lerPreferencias,
  type Preferencias,
  type Tema,
} from "./preferencias";

type Valor = Preferencias & {
  aumentarTexto: () => void;
  diminuirTexto: () => void;
  restaurarTexto: () => void;
  definirTema: (tema: Tema) => void;
  restaurarTudo: () => void;
};

const Contexto = createContext<Valor | null>(null);

/** Guarda o tamanho do texto e as cores escolhidas, e aplica na página inteira. */
export function ProvedorAcessibilidade({ children }: { children: ReactNode }) {
  const [preferencias, setPreferencias] = useState<Preferencias>(PREFERENCIAS_PADRAO);
  const [carregado, setCarregado] = useState(false);

  // O que foi salvo no aparelho só pode ser lido depois que a página abre no navegador.
  useEffect(() => {
    let salvo: string | null = null;
    try {
      salvo = window.localStorage.getItem(CHAVE_PREFERENCIAS);
    } catch {
      // Navegação privada pode bloquear o armazenamento: segue com o padrão.
    }
    setPreferencias(lerPreferencias(salvo));
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    aplicarPreferencias(document.documentElement, preferencias);
    try {
      window.localStorage.setItem(CHAVE_PREFERENCIAS, JSON.stringify(preferencias));
    } catch {
      // Sem armazenamento, a escolha vale só até a página ser fechada.
    }
  }, [preferencias, carregado]);

  const aumentarTexto = useCallback(
    () => setPreferencias((p) => ({ ...p, nivelTexto: aumentarNivel(p.nivelTexto) })),
    [],
  );
  const diminuirTexto = useCallback(
    () => setPreferencias((p) => ({ ...p, nivelTexto: diminuirNivel(p.nivelTexto) })),
    [],
  );
  const restaurarTexto = useCallback(
    () => setPreferencias((p) => ({ ...p, nivelTexto: NIVEL_PADRAO })),
    [],
  );
  const definirTema = useCallback((tema: Tema) => setPreferencias((p) => ({ ...p, tema })), []);
  const restaurarTudo = useCallback(() => setPreferencias(PREFERENCIAS_PADRAO), []);

  const valor = useMemo(
    () => ({
      ...preferencias,
      aumentarTexto,
      diminuirTexto,
      restaurarTexto,
      definirTema,
      restaurarTudo,
    }),
    [preferencias, aumentarTexto, diminuirTexto, restaurarTexto, definirTema, restaurarTudo],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useAcessibilidade(): Valor {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useAcessibilidade precisa estar dentro de ProvedorAcessibilidade");
  return valor;
}
