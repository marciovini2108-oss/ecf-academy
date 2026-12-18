import { Link } from "react-router-dom";
import { ExternalLink } from "./ExternalLink";
import { NoIndex } from "./NoIndex";
import type { SavedPage } from "./savedPages";

const officialTableSources = [
  {
    title: "Tabelas dinâmicas da ECF",
    description:
      "Tabelas do leiaute, planos referenciais e opções usadas na validação e no preenchimento da ECF.",
    href: "https://sped.rfb.gov.br/pasta/show/1644",
  },
  {
    title: "Manuais e tabelas da ECD",
    description:
      "Acesse leiautes e documentos técnicos da Escrituração Contábil Digital.",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos",
  },
  {
    title: "Normas da Receita Federal",
    description:
      "Consulte a fundamentação legal e os atos normativos aplicáveis.",
    href: "https://normas.receita.fazenda.gov.br/",
  },
];

const officialSources = [
  {
    title: "Manuais e documentos técnicos da ECF",
    description: "Leiautes, manuais e arquivos publicados no Portal SPED.",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos",
  },
  {
    title: "Manuais e documentos técnicos da ECD",
    description: "Leiautes, manuais e arquivos publicados no Portal SPED.",
    href: "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos",
  },
  {
    title: "Normas da Receita Federal",
    description:
      "Consulte instruções normativas, atos e demais normas tributárias.",
    href: "https://normas.receita.fazenda.gov.br/",
  },
  {
    title: "Legislação federal · Planalto",
    description: "Consulte leis, decretos e atos da legislação federal.",
    href: "https://www.planalto.gov.br/legislacao/",
  },
] as const;

export function SavedPagesPage({
  pages,
  onRemove,
}: {
  pages: SavedPage[];
  onRemove: (href: string) => void;
}) {
  return (
    <div className="ecd-page saved-pages">
      <header className="ecd-page-header">
        <p className="eyebrow">Sua biblioteca</p>
        <h1>Favoritos</h1>
        <p>
          Guarde registros, blocos e conteúdos para consultar novamente. Os
          favoritos ficam apenas neste navegador.
        </p>
      </header>
      {pages.length === 0 ? (
        <section className="saved-pages-empty">
          <h2>Seus conteúdos salvos aparecerão aqui</h2>
          <p>
            Use “Salvar nos favoritos” nas páginas de conteúdo para criar sua
            lista pessoal.
          </p>
          <Link className="study-dashboard-action" to="/ecf/blocos">
            Explorar registros <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : (
        <ul className="saved-pages-list">
          {pages.map((page) => (
            <li key={page.href}>
              <Link to={page.href}>
                {page.title}
                <span aria-hidden="true">→</span>
              </Link>
              <button
                type="button"
                onClick={() => onRemove(page.href)}
                aria-label={`Remover ${page.title} dos favoritos`}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function OfficialTablesPage() {
  return (
    <div className="ecd-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta técnica</p>
        <h1>Tabelas e códigos oficiais</h1>
        <p>
          Consulte tabelas dinâmicas, códigos e versões publicados pelo SPED
          para o período da escrituração.
        </p>
      </header>
      <section
        className="official-source-list"
        aria-label="Fontes oficiais das tabelas"
      >
        {officialTableSources.map((resource) => (
          <article className="official-source-card" key={resource.href}>
            <div>
              <h2>{resource.title}</h2>
              <p>{resource.description}</p>
            </div>
            <ExternalLink href={resource.href}>
              Abrir fonte oficial
            </ExternalLink>
          </article>
        ))}
      </section>
      <nav className="registry-adjacent" aria-label="Conteúdos relacionados">
        <Link to="/ecf/blocos/J">Mapeamento referencial na ECF</Link>
        <Link to="/ecd/blocos">Registros e plano de contas da ECD</Link>
        <Link to="/fontes">Catálogo de fontes oficiais</Link>
      </nav>
    </div>
  );
}

export function ChartOfAccountsPage() {
  return (
    <div className="ecd-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta contábil</p>
        <h1>Plano de contas e mapeamento referencial</h1>
        <p>
          Consulte como as contas contábeis da entidade aparecem na ECD e como a
          ECF trata o relacionamento referencial.
        </p>
      </header>
      <section className="ecd-section">
        <h2>Estrutura e uso</h2>
        <p>
          A ECD informa o plano de contas utilizado pela pessoa jurídica e os
          lançamentos vinculados. A ECF pode exigir mapeamento para o plano
          referencial e recuperação de dados da ECD, conforme o regime e as
          regras do leiaute.
        </p>
        <ul className="registry-related-links">
          <li>
            <Link to="/ecd/registros/I050">
              ECD · Registro I050 — Plano de Contas
            </Link>
          </li>
          <li>
            <Link to="/ecf/blocos/J">
              ECF · Bloco J — Plano de contas e mapeamento
            </Link>
          </li>
          <li>
            <Link to="/ecf/blocos/K">
              ECF · Bloco K — Saldos contábeis e referenciais
            </Link>
          </li>
        </ul>
      </section>
      <section className="ecd-section">
        <h2>Fontes oficiais</h2>
        <ul className="registry-related-links">
          <li>
            <ExternalLink href="https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos">
              Manual e documentos técnicos da ECD
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href="https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos">
              Manual e documentos técnicos da ECF
            </ExternalLink>
          </li>
        </ul>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <section className="ecd-page">
      <NoIndex />
      <p className="eyebrow">ECF/ECD Academy</p>
      <h1>Página não encontrada</h1>
      <p>O endereço não corresponde a um conteúdo da plataforma.</p>
      <Link className="ecd-text-link" to="/">
        Voltar ao início
      </Link>
    </section>
  );
}

export function OfficialSourcesPage() {
  return (
    <div className="ecd-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Atualização profissional</p>
        <h1>Fontes oficiais</h1>
        <p>
          Consulte os documentos de origem e confirme a versão aplicável ao
          período da escrituração.
        </p>
      </header>
      <section
        className="official-source-list"
        aria-label="Portais e documentos oficiais"
      >
        {officialSources.map((source) => (
          <article className="official-source-card" key={source.href}>
            <div>
              <h2>{source.title}</h2>
              <p>{source.description}</p>
            </div>
            <ExternalLink href={source.href}>Abrir fonte oficial</ExternalLink>
          </article>
        ))}
      </section>
      <p className="registry-notice">
        A presença de uma fonte nesta página não substitui a conferência de
        vigência, leiaute, período e situação específica do contribuinte.
      </p>
    </div>
  );
}
