import { ExternalLink } from "../ExternalLink";
import type { TopicSource } from "./sources";

export function TopicSources({ items }: { items: TopicSource[] }) {
  return (
    <div className="critical-topic-sources">
      <h3>Fontes oficiais para consulta</h3>
      <ul>
        {items.map((source) => (
          <li key={source.href}>
            <ExternalLink href={source.href}>{source.label}</ExternalLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
