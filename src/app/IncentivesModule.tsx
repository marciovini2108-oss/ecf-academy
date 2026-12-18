import { Link, useParams } from "react-router-dom";
import { incentiveTopics } from "../data/incentiveTopics";
import { ExternalLink } from "./ExternalLink";
import { ReviewStatusBadge } from "./ReviewStatusBadge";

export function IncentivesPage() {
  const groups = Array.from(
    new Set(incentiveTopics.map((topic) => topic.group)),
  );

  return (
    <div className="ecd-page incentives-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta tributária</p>
        <h1>Incentivos fiscais</h1>
        <p>
          Consulte conceitos, requisitos, efeitos na ECF/ECD e fontes oficiais.
          A aplicação depende da modalidade, da legislação vigente e do período
          da escrituração.
        </p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status="in_review" />
          <span className="ecd-status">
            ECF · Leiaute 12 · AC 2025/situações especiais de 2026
          </span>
          <span className="ecd-status">
            ECD · Leiaute 9 · atualização janeiro de 2026
          </span>
        </div>
      </header>
      <section className="registry-notice" aria-label="Escopo dos conteúdos">
        <strong>Como consultar</strong>
        <p>
          As referências do Manual da ECF estão delimitadas ao leiaute e aos
          períodos indicados. Para cada benefício, confirme vigência,
          habilitação, documentos, limites e alterações legais antes de apurar
          valores.
        </p>
      </section>
      {groups.map((group) => (
        <section
          className="ecd-section incentives-group"
          key={group}
          aria-labelledby={`incentive-group-${group.replace(/\W+/g, "-")}`}
        >
          <h2 id={`incentive-group-${group.replace(/\W+/g, "-")}`}>{group}</h2>
          <ul className="incentive-topic-grid">
            {incentiveTopics
              .filter((topic) => topic.group === group)
              .map((topic) => (
                <li key={topic.id}>
                  <Link
                    className="incentive-topic-card"
                    to={`/incentivos/${topic.id}`}
                  >
                    <span>{topic.title}</span>
                    <small>
                      {topic.concept} <span aria-hidden="true">→</span>
                    </small>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function IncentiveTopicPage() {
  const { topicId } = useParams();
  const topic = incentiveTopics.find((item) => item.id === topicId);

  if (!topic) {
    return (
      <div className="ecd-page incentives-page">
        <h1>Tema não encontrado</h1>
        <Link className="ecd-text-link" to="/incentivos">
          Voltar aos incentivos fiscais
        </Link>
      </div>
    );
  }

  return (
    <div className="ecd-page incentives-page">
      <nav className="registry-breadcrumbs" aria-label="Caminho da página">
        <Link to="/">Início</Link>
        <span aria-hidden="true">/</span>
        <Link to="/incentivos">Incentivos fiscais</Link>
        <span aria-hidden="true">/</span>
        <span>{topic.title}</span>
      </nav>
      <header className="ecd-page-header">
        <p className="eyebrow">{topic.group}</p>
        <h1>{topic.title}</h1>
        <p>{topic.concept}</p>
        <div className="ecd-statuses">
          <ReviewStatusBadge status="in_review" />
          <span className="ecd-status">Base normativa indicada</span>
          <span className="ecd-status">Confira o período de apuração</span>
        </div>
      </header>
      <section className="registry-notice">
        <strong>Aplicação condicionada à norma vigente</strong>
        <p>{topic.risks}</p>
      </section>
      <section
        className="ecd-section"
        aria-label={`Detalhes de ${topic.title}`}
      >
        <div className="incentive-detail-grid">
          <article>
            <h2>Objetivo</h2>
            <p>{topic.objective}</p>
          </article>
          <article>
            <h2>Base legal</h2>
            <p>{topic.legalBasis}</p>
          </article>
          <article>
            <h2>Benefício</h2>
            <p>{topic.benefit}</p>
          </article>
          <article>
            <h2>Empresas elegíveis</h2>
            <p>{topic.eligibility}</p>
          </article>
          <article>
            <h2>Critérios de utilização</h2>
            <p>{topic.criteria}</p>
          </article>
          <article>
            <h2>Impacto tributário</h2>
            <p>{topic.taxImpact}</p>
          </article>
        </div>
      </section>
      <section className="ecd-section" aria-label="Reflexos nas escriturações">
        <div className="incentive-detail-grid">
          <article>
            <h2>Reflexos na ECF</h2>
            <p>{topic.ecfImpact}</p>
          </article>
          <article>
            <h2>Reflexos na ECD</h2>
            <p>{topic.ecdImpact}</p>
          </article>
        </div>
      </section>
      <section
        className="ecd-section"
        aria-labelledby="incentive-records-title"
      >
        <h2 id="incentive-records-title">Registros e conteúdos relacionados</h2>
        {topic.records.length ? (
          <ul className="registry-related-links">
            {topic.records.map((record) => (
              <li key={record.to}>
                <Link to={record.to}>{record.label}</Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            Consulte o mapa de blocos e registros para localizar a estrutura
            correspondente ao regime e ao período.
          </p>
        )}
      </section>
      <section className="ecd-section" aria-labelledby="incentive-case-title">
        <h2 id="incentive-case-title">Caso prático</h2>
        <p>{topic.example}</p>
        <p className="registry-source-note">
          Exemplo conceitual, sem cálculo de tributo ou afirmação de
          elegibilidade.
        </p>
      </section>
      <section className="ecd-section" aria-labelledby="incentive-faq-title">
        <h2 id="incentive-faq-title">Perguntas frequentes</h2>
        <div className="registry-details">
          {topic.questions.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <div className="registry-detail-body">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section
        className="ecd-section incentives-sources"
        aria-labelledby="incentive-sources-title"
      >
        <h2 id="incentive-sources-title">Fontes oficiais</h2>
        <ul>
          {topic.sources.map((source) => (
            <li key={source.href}>
              <ExternalLink href={source.href}>{source.label}</ExternalLink>
              <span> · {source.reference}</span>
            </li>
          ))}
        </ul>
      </section>
      <nav
        className="registry-adjacent"
        aria-label="Escriturações relacionadas"
      >
        <Link to="/ecf/blocos">Consultar mapa da ECF</Link>
        <Link to="/ecd/blocos">Consultar mapa da ECD</Link>
        <Link to="/glossario">Glossário fiscal e contábil</Link>
      </nav>
    </div>
  );
}
