export type Article = {
  id: string;
  title: string;
  summary: string;
  content: string;
  authorId: string;
  authorName: string;
  banner?: string; 
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

const KEY = "mindblog.articles";

const SEED: Article[] = [
  {
    id: "a_ai_2025",
    title: "O Futuro da Inteligência Artificial em 2025",
    summary:
      "Como modelos generativos, agentes autônomos e regulação estão redesenhando a próxima década de software.",
    content: `A cada ano que passa, a inteligência artificial deixa de ser uma promessa distante para se tornar parte da infraestrutura invisível que sustenta o dia a dia.

## Da automação à autonomia

Em 2025 os chamados "agentes" deixaram de ser demonstrações e passaram a executar fluxos reais — abrir tickets, revisar contratos, sugerir código, orquestrar campanhas. A fronteira entre "ferramenta" e "colaborador" está mais borrada do que nunca.

## O papel das empresas

Consultorias e times de produto que dominarem esse novo desenho — mais eventos, menos telas — vão liderar a próxima onda de eficiência.

> "Talk is cheap. Show us the code." — e, cada vez mais, mostre também o dado.

## O que esperar

- Modelos menores, especializados e rodando na borda
- Pipelines de avaliação como parte do CI
- Regulação por caso de uso, não por modelo`,
    authorId: "u_demo",
    authorName: "Ana Martins",
    tags: ["IA", "Tecnologia", "Tendências"],
    createdAt: "2025-11-04T10:00:00.000Z",
    updatedAt: "2025-11-04T10:00:00.000Z",
  },
  {
    id: "a_design_systems",
    title: "Design Systems que Escalam sem Sufocar o Time",
    summary:
      "Tokens, componentes e governança leve: o equilíbrio entre consistência e velocidade de entrega.",
    content: `Um design system não é uma biblioteca de botões — é um contrato entre design, produto e engenharia.

## Comece pelos tokens

Cores, tipografia, espaçamento e raios definidos como variáveis semânticas evitam o caos das exceções.

## Componentes como convenções

Prefira poucos componentes muito bem pensados a dezenas de variações mornas.`,
    authorId: "u_demo",
    authorName: "Ana Martins",
    tags: ["Design", "Frontend"],
    createdAt: "2025-10-18T14:30:00.000Z",
    updatedAt: "2025-10-20T09:15:00.000Z",
  },
  {
    id: "a_typescript_tips",
    title: "TypeScript além do básico: padrões que valem ouro",
    summary:
      "Tipos discriminados, satisfies, template literals — os recursos que separam código bom de código robusto.",
    content: `TypeScript virou padrão no ecossistema React, mas a maior parte dos times ainda usa 20% do que a linguagem oferece.

## satisfies em vez de as

O operador \`satisfies\` valida sem alargar o tipo, mantendo o inferido preciso.

## Uniões discriminadas

Modelam estados de forma que o compilador impede combinações inválidas.`,
    authorId: "u_demo",
    authorName: "Ana Martins",
    tags: ["TypeScript", "Frontend"],
    createdAt: "2025-09-22T08:00:00.000Z",
    updatedAt: "2025-09-22T08:00:00.000Z",
  },
  {
    id: "a_react_perf",
    title: "Performance em React sem virar cientista",
    summary:
      "Um roteiro pragmático para diagnosticar renders desnecessários e melhorar percepção de velocidade.",
    content: `Performance em React quase nunca é sobre \`useMemo\` — é sobre entender o que renderiza e por quê.

## Meça primeiro

React DevTools Profiler é o ponto de partida obrigatório.

## Divida o trabalho

Suspense, transições e lazy loading resolvem 80% dos gargalos reais.`,
    authorId: "u_demo",
    authorName: "Ana Martins",
    tags: ["React", "Performance"],
    createdAt: "2025-08-11T16:45:00.000Z",
    updatedAt: "2025-08-11T16:45:00.000Z",
  },
  {
    id: "a_carreira_dev",
    title: "Carreira dev: como sair do júnior sem se perder",
    summary:
      "Conselhos honestos sobre progressão técnica, comunicação e escolhas de projeto no início de carreira.",
    content: `Sair do júnior tem menos a ver com dominar frameworks e mais com aprender a decidir sob incerteza.

## Escreva mais que código

Documente decisões. RFCs curtos valem mais que reuniões longas.

## Peça feedback específico

"Como posso melhorar?" gera respostas mornas. Pergunte sobre uma PR, uma reunião, um trecho.`,
    authorId: "u_demo",
    authorName: "Ana Martins",
    tags: ["Carreira"],
    createdAt: "2025-07-02T12:00:00.000Z",
    updatedAt: "2025-07-02T12:00:00.000Z",
  },
  {
    id: "a_arquitetura",
    title: "Arquitetura de front: monólito, ilhas ou micro-frontends?",
    summary:
      "Uma comparação prática das principais abordagens e quando cada uma faz sentido no mundo real.",
    content: `A resposta curta: quase sempre monólito bem organizado. A resposta longa envolve time, produto e ciclo de deploy.

## Monólito modular

Fácil de refatorar, fácil de deployar. Escala melhor do que se imagina.

## Ilhas

Boas para sites de conteúdo com interatividade pontual.

## Micro-frontends

Só valem a pena quando há múltiplos times independentes com cadências diferentes.`,
    authorId: "u_demo",
    authorName: "Ana Martins",
    tags: ["Arquitetura", "Frontend"],
    createdAt: "2025-06-14T09:20:00.000Z",
    updatedAt: "2025-06-14T09:20:00.000Z",
  },
];

function read(): Article[] {
  if (typeof window === "undefined") return SEED;
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED));
    return SEED;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return SEED;
  }
}

function write(list: Article[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function listArticles(): Article[] {
  return [...read()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getArticle(id: string): Article | undefined {
  return read().find((a) => a.id === id);
}

export function listByAuthor(authorId: string): Article[] {
  return listArticles().filter((a) => a.authorId === authorId);
}

export function createArticle(
  data: Omit<Article, "id" | "createdAt" | "updatedAt">,
): Article {
  const now = new Date().toISOString();
  const article: Article = {
    ...data,
    id: `a_${Date.now().toString(36)}`,
    createdAt: now,
    updatedAt: now,
  };
  write([article, ...read()]);
  return article;
}

export function updateArticle(id: string, data: Partial<Article>): Article {
  const list = read();
  const idx = list.findIndex((a) => a.id === id);
  if (idx === -1) throw new Error("Artigo não encontrado");
  const merged: Article = {
    ...list[idx],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  list[idx] = merged;
  write(list);
  return merged;
}

export function deleteArticle(id: string) {
  write(read().filter((a) => a.id !== id));
}
