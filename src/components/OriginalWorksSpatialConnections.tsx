import { useId, useState } from "react";
import { Link } from "react-router-dom";
import type { WikiArticle } from "../data/transcosmic-wiki";

type Edge = { slug: string; title: string; direction: "Outgoing" | "Incoming" };
const zoomLevels = [1, 1.25, 1.55];

export default function OriginalWorksSpatialConnections({ article, pathFor }: {
  article: WikiArticle;
  pathFor: (slug: string) => string;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const headingId = useId();
  const markerId = useId();
  const edges: Edge[] = [
    ...article.related.map(link => ({ slug: link.slug, title: link.label, direction: "Outgoing" as const })),
    ...article.backlinks.map(link => ({ slug: link.slug, title: link.title, direction: "Incoming" as const })),
  ];
  const points = edges.map((edge, i) => {
    const angle = i / edges.length * Math.PI * 2 - Math.PI / 2;
    return { ...edge, x: 50 + 34 * Math.cos(angle), y: 50 + 32 * Math.sin(angle) };
  });

  if (!edges.length) return null;

  return <details className="ow-spatial" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary id={headingId}>Spatial view</summary>
    {open && <>
      <p>Arrows show the direction of direct editorial references. A list of those same references follows the diagram.</p>
      <div className="ow-spatial-controls" role="group" aria-label="Diagram zoom">
        <button type="button" disabled={index === 0} onClick={() => setIndex(current => Math.max(0, current - 1))}>Zoom out</button>
        <button type="button" disabled={index === zoomLevels.length - 1} onClick={() => setIndex(current => Math.min(zoomLevels.length - 1, current + 1))}>Zoom in</button>
        <button type="button" onClick={event => {
          setIndex(0);
          event.currentTarget.closest(".ow-spatial")?.querySelector(".ow-spatial-scroll")?.scrollTo({ left: 0, top: 0 });
        }}>Reset zoom</button>
        <output aria-live="polite">{Math.round(zoomLevels[index] * 100)}%</output>
      </div>
      <div className="ow-spatial-scroll" tabIndex={0} role="region" aria-labelledby={headingId}>
        <div className="ow-spatial-map" style={{ width: zoomLevels[index] * 100 + "%", minWidth: zoomLevels[index] * 470 }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs><marker id={markerId} viewBox="0 0 10 10" markerWidth="6" markerHeight="6" refX="9" refY="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>
            <ellipse cx="50" cy="50" rx="34" ry="32" className="ow-spatial-orbit"/>
            <ellipse cx="50" cy="50" rx="22" ry="21" className="ow-spatial-orbit"/>
            {points.map((point, i) => {
              const dx = point.x - 50;
              const dy = point.y - 50;
              const incoming = point.direction === "Incoming";
              return <line key={i} className={incoming ? "ow-spatial-incoming" : undefined}
                x1={50 + dx * (incoming ? .82 : .22)} y1={50 + dy * (incoming ? .82 : .22)}
                x2={50 + dx * (incoming ? .22 : .82)} y2={50 + dy * (incoming ? .22 : .82)}
                markerEnd={`url(#${markerId})`} />;
            })}
          </svg>
          <span className="ow-spatial-center">{article.title}</span>
          {points.map((point, i) => <Link key={point.slug + ":" + i} to={pathFor(point.slug)}
            className="ow-spatial-node" style={{ left: point.x + "%", top: point.y + "%" }}
            aria-label={point.direction + " reference: focus " + point.title} title={point.title}>
            {point.title}
          </Link>)}
        </div>
      </div>
    </>}
  </details>;
}
