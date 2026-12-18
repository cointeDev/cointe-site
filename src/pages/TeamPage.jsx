import { useState } from "react";

// ============================================================================
// DADOS DA EQUIPE COINTE 2026
// ============================================================================

const COORDENADOR_GERAL = {
  nome: "Josenildo Gomes de Oliveira Souza",
  cargo: "Coordenador Geral",
  iniciais: "JG",
};

const COORDENADORES_AREA = [
  {
    nome: "Andressa Jully Bento de Medeiros Silva",
    cargo: "Coordenadora Pedagógica",
    iniciais: "AJ",
  },
  {
    nome: "Pedro Fernandes de Sousa",
    cargo: "Coordenador Administrativo",
    iniciais: "PF",
  },
  {
    nome: "Zabdiel Lima de Medeiros",
    cargo: "Coordenador do LABCRIE",
    iniciais: "ZL",
  },
];

const SETORES = [
  {
    id: "pedagogica",
    filtro: "Pedagógica",
    titulo: "Equipe Pedagógica",
    email: "pedagogico@cointe.rn.gov.br", // Altere se necessário
    icone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-[#0072B5]"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    membros: [
      { nome: "Alana Medeiros de Araújo" },
      { nome: "Amanda Caroline Damasceno Tavares" },
      { nome: "Ana Beatriz Felix Lucena" },
      { nome: "Andrea Gurgel de Freitas" },
      { nome: "Arthur dos Santos Flor" },
      { nome: "Bruno Claytton Oliveira da Silva" },
      { nome: "Luis Cavalcante Fonseca Júnior" },
      { nome: "Elisângela Tavares Dias" },
      { nome: "Ligia Márcia de Souza Medeiros" },
      { nome: "Lisane Mariadne Melo de Paiva" },
      { nome: "Maria Luziene de Medeiros" },
      { nome: "Naama Pegado Ferreira" },
      { nome: "Zelda Simplicio de Sales Caldas" },
    ],
  },
  {
    id: "ti",
    filtro: "TI",
    titulo: "Equipe de TI",
    email: "suporte@cointe.rn.gov.br",
    icone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-[#0072B5]"
        aria-hidden="true"
      >
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
    membros: [
      { nome: "Anna Leticia Fernandes Barbosa" },
      { nome: "Arthur Gaag Duarte David" },
      { nome: "Erivaldo Constantino de Figueiredo Filho" },
      { nome: "José Gildenilson Da Silva" },
      { nome: "Lucas Toshio Nascimento da Silva" },
      { nome: "Maria Clara Macedo de Sousa" },
    ],
  },
  {
    id: "rieh",
    filtro: "RIEH",
    titulo: "Equipe RIEH",
    email: "rieh@cointe.rn.gov.br", // Altere se necessário
    icone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-[#0072B5]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
    membros: [
      { nome: "Bruno Vinicius Ferreira Chagas de Oliveira" },
      { nome: "Caio Felipe de Araújo Domingos" },
      { nome: "Josenildo Gomes de Oliveira Souza" },
      { nome: "Gabriel Luiz Lima Medeiros" },
      { nome: "José Carlos Nepomuceno Neto" },
    ],
  },
  {
    id: "libras",
    filtro: "LIBRAS",
    titulo: "Intérpretes de LIBRAS",
    email: "libras@cointe.rn.gov.br", // Altere se necessário
    icone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-[#0072B5]"
        aria-hidden="true"
      >
        <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
        <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
        <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </svg>
    ),
    membros: [
      { nome: "Isadora Cauane Ramos Bezerra" },
      { nome: "João Paulo Kleyton F. Nascimento" },
      { nome: "Júlia Carolina de Oliveira Farias" },
      { nome: "Maiara Bezerra Rodrigues" },
    ],
  },
  {
    id: "comunicacao",
    filtro: "Comunicação",
    titulo: "Comunicação & Marketing",
    email: "comunicacao@cointe.rn.gov.br", // Altere se necessário
    icone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-[#0072B5]"
        aria-hidden="true"
      >
        <path d="m3 11 18-5v12L3 14v-3z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    ),
    membros: [
      { nome: "Núbia Cristina Batalha Diogenes", cargo: "Comunicação & Marketing" },
    ],
  },
  {
    id: "administracao",
    filtro: "Administração",
    titulo: "Administração",
    email: "cointe@rn.gov.br", // Altere se necessário
    icone: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 text-[#0072B5]"
        aria-hidden="true"
      >
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    membros: [
      { nome: "Leylane de Oliveira Costa", cargo: "Administração" },
    ],
  },
];

const FILTROS = [
  "Todos",
  "Coordenação",
  "Pedagógica",
  "TI",
  "RIEH",
  "LIBRAS",
  "Comunicação",
  "Administração",
];

// Função auxiliar para gerar as iniciais automaticamente
function obterIniciais(nome) {
  const ignorar = new Set(["de", "da", "do", "dos", "das", "e"]);
  const partes = nome
    .trim()
    .split(/\s+/)
    .filter((p) => !ignorar.has(p.toLowerCase()));

  if (partes.length === 0) return "";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

export function TeamPage() {
  const [filtroAtivo, setFiltroAtivo] = useState("Todos");

  const mostrarCoordenacao =
    filtroAtivo === "Todos" || filtroAtivo === "Coordenação";

  const setoresVisiveis = SETORES.filter(
    (setor) => filtroAtivo === "Todos" || filtroAtivo === setor.filtro
  );

  return (
    <section className="w-full bg-[#F4F8FB] px-4 pt-8 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* ============================================================
            1. CABEÇALHO DA PÁGINA
            ============================================================ */}
        <header className="mb-10 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#80B2CF]/40 bg-[#E6F0F6] px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#0072B5] uppercase">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#0072B5]"
              aria-hidden="true"
            />
            Coordenação Estadual • Ano Letivo 2026
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#002C45] sm:text-5xl">
            Conheça a Equipe <span className="text-[#0072B5]">COINTE</span> 2026
          </h1>
        </header>

        {/* ============================================================
            2. BARRA DE FILTROS (PILLS)
            ============================================================ */}
        <nav
          aria-label="Filtrar equipe por setor"
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
        >
          {FILTROS.map((filtro) => {
            const ativo = filtroAtivo === filtro;
            return (
              <button
                key={filtro}
                type="button"
                onClick={() => setFiltroAtivo(filtro)}
                aria-pressed={ativo}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  ativo
                    ? "bg-[#0072B5] text-white shadow-xs"
                    : "border border-[#80B2CF]/70 bg-white text-[#002C45] hover:border-[#0072B5] hover:bg-[#E6F0F6]/60"
                }`}
              >
                {filtro}
              </button>
            );
          })}
        </nav>

        {/* ============================================================
            3. LIDERANÇA (COORDENADOR GERAL + COORDENADORES DE ÁREA)
            ============================================================ */}
        {mostrarCoordenacao && (
          <div className="mb-12 space-y-5">
            {/* Card em destaque do Coordenador Geral */}
            <article className="flex flex-col items-center gap-5 rounded-2xl bg-[#002C45] p-6 text-center shadow-sm sm:flex-row sm:p-7 sm:text-left">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#E3F23D] text-xl font-extrabold text-[#002C45] shadow-xs">
                {COORDENADOR_GERAL.iniciais}
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {COORDENADOR_GERAL.nome}
                </h2>
                <p className="mt-1 text-sm text-[#80B2CF]">
                  {COORDENADOR_GERAL.cargo}
                </p>
                <span className="mt-2.5 inline-block rounded-md bg-[#E3F23D] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#002C45] uppercase">
                  Coordenação Geral
                </span>
              </div>
            </article>

            {/* Grade de 3 colunas para os Coordenadores de Área */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {COORDENADORES_AREA.map((coord) => (
                <article
                  key={coord.nome}
                  className="flex items-center gap-4 rounded-xl border border-[#D6E4EE] border-l-4 border-l-[#0072B5] bg-white p-4 shadow-[0_1px_4px_rgba(0,44,69,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0072B5] hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0072B5] text-sm font-bold text-white">
                    {coord.iniciais}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-snug text-[#002C45]">
                      {coord.nome}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {coord.cargo}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================
            4. SEÇÕES TEMÁTICAS POR SETOR
            ============================================================ */}
        <div className="space-y-10">
          {setoresVisiveis.map((setor) => (
            <section key={setor.id} aria-labelledby={`titulo-${setor.id}`}>
              {/* Cabeçalho do setor com contagem e link de contato */}
              <div className="mb-4 flex flex-col gap-2 border-b border-[#D6E4EE] pb-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  {setor.icone}
                  <h2
                    id={`titulo-${setor.id}`}
                    className="text-base font-bold text-[#002C45]"
                  >
                    {setor.titulo}
                  </h2>
                  <span className="text-xs font-medium text-slate-500">
                    · {setor.membros.length}{" "}
                    {setor.membros.length === 1 ? "integrante" : "integrantes"}
                  </span>
                </div>

                {setor.email && (
                  <a
                    href={`mailto:${setor.email}`}
                    className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#E6F0F6]/70 px-3 py-1 text-xs font-medium text-[#0072B5] transition-colors hover:bg-[#0072B5] hover:text-white"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>Entre em contato: {setor.email}</span>
                  </a>
                )}
              </div>

              {/* Grade de 3 colunas alinhadas à esquerda */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {setor.membros.map((membro) => (
                  <article
                    key={`${setor.id}-${membro.nome}`}
                    className="flex items-center gap-3.5 rounded-xl border border-[#D6E4EE] bg-white px-4 py-3.5 shadow-[0_1px_3px_rgba(0,44,69,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0072B5] hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E6F0F6] text-xs font-bold text-[#002C45]">
                      {obterIniciais(membro.nome)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold leading-snug text-[#002C45]">
                        {membro.nome}
                      </h3>
                      {membro.cargo && (
                        <p className="mt-0.5 text-xs text-slate-500">
                          {membro.cargo}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}