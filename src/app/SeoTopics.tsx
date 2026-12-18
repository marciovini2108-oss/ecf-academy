import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "./ExternalLink";
import { NoIndex } from "./NoIndex";

type Topic = {
  title: string;
  intro: string;
  answer: string;
  steps: string[];
  records: { code: string; module: "ecf" | "ecd"; label: string }[];
  sources: { label: string; href: string }[];
  related: { label: string; to: string }[];
};

const ecfManual =
  "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecf/manuais-e-documentos-tecnicos";
const ecdManual =
  "https://www.gov.br/sped/pt-br/assuntos/escrituracoes-digitais/ecd/manuais-e-documentos-tecnicos";
const ecfNorm =
  "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114966";
const ecdNorm =
  "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/114965";

const topics: Record<string, Topic> = {
  "como-corrigir-erro-m300": {
    title: "Como corrigir erro M300 na ECF",
    intro:
      "Guia de investigação para críticas relacionadas ao registro de lançamentos da Parte A do e-Lalur.",
    answer:
      "Confirme o período, a forma de apuração, os campos do lançamento e a relação citada no Manual antes de corrigir ou regerar o registro.",
    steps: [
      "Capture a mensagem completa do PVA.",
      "Confira a finalidade e os campos do M300.",
      "Valide os vínculos com M305 e M310.",
      "Corrija a origem ou o relacionamento indicado.",
      "Revalide a ECF e confira os efeitos no Bloco N.",
    ],
    records: [
      { module: "ecf", code: "M300", label: "Lançamentos da Parte A" },
      { module: "ecf", code: "M305", label: "Conta da Parte B" },
      { module: "ecf", code: "M310", label: "Contas contábeis relacionadas" },
    ],
    sources: [
      { label: "Manual da ECF", href: ecfManual },
      { label: "IN RFB nº 2.004/2021", href: ecfNorm },
    ],
    related: [
      { label: "Registro M300", to: "/ecf/registros/M300" },
      { label: "Registro M305", to: "/ecf/registros/M305" },
      { label: "Bloco M", to: "/ecf/blocos/M" },
      { label: "Central de erros", to: "/central-de-erros?module=ecf&q=M300" },
    ],
  },
  "como-recuperar-aecd-naecf": {
    title: "Como recuperar a ECD na ECF",
    intro:
      "Roteiro para entender a recuperação de dados contábeis quando aplicável ao período e ao leiaute.",
    answer:
      "A recuperação depende da ECD disponível, das parametrizações, da versão dos leiautes e das regras do Manual da ECF.",
    steps: [
      "Confirme o período e o arquivo da ECD.",
      "Valide plano de contas, lançamentos e demonstrações.",
      "Recupere as informações no fluxo do Bloco C.",
      "Reavalie os vínculos referenciais e os registros dependentes.",
      "Concilie os dados recuperados antes da entrega.",
    ],
    records: [
      { module: "ecd", code: "I050", label: "Plano de contas da ECD" },
      { module: "ecd", code: "I200", label: "Lançamentos contábeis" },
      { module: "ecf", code: "C050", label: "Plano de contas recuperado" },
      { module: "ecf", code: "C051", label: "Plano referencial recuperado" },
    ],
    sources: [
      { label: "Manual da ECD", href: ecdManual },
      { label: "Manual da ECF", href: ecfManual },
    ],
    related: [
      { label: "Fluxo ECD → ECF", to: "/integracao-ecd-ecf" },
      { label: "Registro I050", to: "/ecd/registros/I050" },
      { label: "Bloco C da ECF", to: "/ecf/blocos/C" },
    ],
  },
  "saldo-negativo-irpj": {
    title: "O que é saldo negativo de IRPJ",
    intro:
      "Explicação didática sobre formação, controle e utilização de valores negativos ou antecipações de IRPJ.",
    answer:
      "O saldo negativo deve ser identificado pela conciliação da apuração com recolhimentos, retenções e ajustes admitidos pela legislação do período.",
    steps: [
      "Reconcilie a apuração da ECF.",
      "Separe retenções, estimativas e outros créditos.",
      "Confira o período e a disponibilidade do saldo.",
      "Documente a composição do crédito.",
      "Avalie compensação, restituição ou procedimento fiscal aplicável.",
    ],
    records: [
      { module: "ecf", code: "N600", label: "Apuração do IRPJ" },
      {
        module: "ecf",
        code: "M355",
        label: "Controle relacionado ao Lucro Real",
      },
    ],
    sources: [
      { label: "Tema fiscal crítico", href: "/temas-fiscais#saldo-negativo" },
      {
        label: "IN RFB nº 1.700/2017",
        href: "https://normasinternet2.receita.fazenda.gov.br/#/consulta/externa/81268",
      },
    ],
    related: [
      { label: "PER/DCOMP", to: "/central-de-erros?q=PER/DCOMP" },
      { label: "Cruzamentos fiscais", to: "/temas-fiscais#cruzamentos" },
      { label: "Simuladores", to: "/simuladores" },
    ],
  },
  "como-preencher-i050": {
    title: "Como preencher o registro I050",
    intro:
      "Guia para compreender o plano de contas informado na ECD e seus impactos na recuperação.",
    answer:
      "O I050 apresenta contas contábeis e exige consistência com lançamentos, natureza da conta e estrutura utilizada no período.",
    steps: [
      "Identifique o plano contábil utilizado.",
      "Confirme natureza e nível das contas.",
      "Confira contas analíticas e sintéticas.",
      "Relaciona as contas aos lançamentos dos registros I200/I250.",
      "Avalie o mapeamento referencial e os reflexos na ECF.",
    ],
    records: [
      { module: "ecd", code: "I050", label: "Plano de contas" },
      { module: "ecd", code: "I051", label: "Plano referencial associado" },
      { module: "ecd", code: "I200", label: "Lançamentos" },
      { module: "ecd", code: "J100", label: "Balanço patrimonial" },
    ],
    sources: [
      { label: "Manual da ECD", href: ecdManual },
      { label: "IN RFB nº 2.003/2021", href: ecdNorm },
    ],
    related: [
      { label: "Registro I050", to: "/ecd/registros/I050" },
      {
        label: "Mapeamento referencial",
        to: "/temas-fiscais#mapeamento-referencial",
      },
      { label: "Fluxo ECD → ECF", to: "/integracao-ecd-ecf" },
    ],
  },
  "prazo-entrega-ecf": {
    title: "Prazo de entrega da ECF",
    intro:
      "Consulta didática sobre o prazo geral e as situações especiais que podem alterar a entrega.",
    answer:
      "Regra geral, a entrega ocorre até o último dia útil de julho do ano seguinte ao ano-calendário, sujeito às exceções e situações previstas na legislação vigente.",
    steps: [
      "Identifique o ano-calendário.",
      "Confira eventos especiais ou situações de liquidação.",
      "Localize a norma vigente para o período.",
      "Verifique eventuais alterações publicadas.",
      "Planeje validação, assinatura e transmissão.",
    ],
    records: [
      { module: "ecf", code: "0000", label: "Identificação do período" },
      { module: "ecf", code: "0990", label: "Encerramento do arquivo" },
    ],
    sources: [
      { label: "Manual da ECF", href: ecfManual },
      { label: "IN RFB nº 2.004/2021", href: ecfNorm },
    ],
    related: [
      {
        label: "Prazos, multas e retificação",
        to: "/temas-fiscais#prazos-retificacao",
      },
      { label: "Registro 0000", to: "/ecf/registros/0000" },
    ],
  },
};

export function SeoTopicPage() {
  const { topicId } = useParams();
  const topic = topicId ? topics[topicId] : undefined;

  if (!topic) {
    return (
      <div className="ecd-page">
        <NoIndex />
        <h1>Conteúdo não encontrado</h1>
        <Link to="/temas-fiscais">Consultar temas fiscais críticos</Link>
      </div>
    );
  }

  return (
    <article className="ecd-page seo-topic-page">
      <header className="ecd-page-header">
        <p className="eyebrow">Consulta técnica</p>
        <h1>{topic.title}</h1>
        <p>{topic.intro}</p>
      </header>

      <section className="seo-topic-answer" aria-labelledby="seo-answer-title">
        <h2 id="seo-answer-title">Resposta rápida</h2>
        <p>{topic.answer}</p>
      </section>

      <section className="ecd-section" aria-labelledby="seo-steps-title">
        <h2 id="seo-steps-title">Como proceder</h2>
        <ol className="learning-profile-path">
          {topic.steps.map((step) => (
            <li key={step}>
              <strong>{step}</strong>
            </li>
          ))}
        </ol>
      </section>

      <section className="ecd-section" aria-labelledby="seo-records-title">
        <h2 id="seo-records-title">Registros envolvidos</h2>
        <div className="seo-topic-records">
          {topic.records.map((record) => (
            <Link
              key={`${record.module}-${record.code}`}
              to={`/${record.module}/registros/${record.code}`}
            >
              <code>{record.code}</code>
              <strong>{record.label}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="ecd-section" aria-labelledby="seo-related-title">
        <h2 id="seo-related-title">Continue aprendendo</h2>
        <ul className="registry-related-links">
          {topic.related.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="ecd-section" aria-labelledby="seo-sources-title">
        <h2 id="seo-sources-title">Fontes oficiais</h2>
        <ul>
          {topic.sources.map((source) => (
            <li key={source.href}>
              {source.href.startsWith("http") ? (
                <ExternalLink href={source.href}>{source.label}</ExternalLink>
              ) : (
                <Link to={source.href}>{source.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
