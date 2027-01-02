// Content blocks for news articles. Each item in an article's `content`
// array has a `type` that picks one of the blocks below.
export default function ArticleBlock({ block, onOpenImage }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;

    case "heading":
      return <h3 className="article-heading">{block.text}</h3>;

    case "image":
      return (
        <figure
          className={`article-figure${block.wide ? " article-figure-wide" : ""}`}
        >
          <img
            src={block.src}
            alt={block.alt || block.caption || ""}
            onClick={() => onOpenImage(block.src, Boolean(block.figure))}
          />

          {block.legend && (
            <ol className="article-legend">
              {block.legend.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          )}

          <figcaption>
            {block.figure && (
              <span className="article-figure-tag">
                From the paper: {block.figure}
                <span className="article-tap-hint"> (tap to enlarge)</span>
              </span>
            )}
            {block.caption}
            {block.credit && (
              <span className="article-credit">{block.credit}</span>
            )}
          </figcaption>
        </figure>
      );

    case "stats":
      return (
        <dl className="article-stats">
          {block.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      );

    case "bars": {
      const max = block.max || 100;

      return (
        <figure className="article-bars">
          <h4>{block.title}</h4>

          {block.items.map((item) => (
            <div className="article-bar" key={item.label}>
              <span className="article-bar-label">{item.label}</span>
              <div className="article-bar-track">
                <div
                  className={`article-bar-fill${item.highlight ? " highlight" : ""}`}
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
              <span className="article-bar-value">
                {item.value}
                {block.unit}
              </span>
            </div>
          ))}

          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    }

    case "list":
      return (
        <ul className="article-list">
          {block.items.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong> {item.text}
            </li>
          ))}
        </ul>
      );

    case "callout":
      return (
        <aside className="article-callout">
          <h4>{block.title}</h4>
          <p>{block.text}</p>
        </aside>
      );

    default:
      return null;
  }
}

export function ArticleSource({ source }) {
  return (
    <section className="article-source">
      <h3>About the original paper</h3>
      <p>
        {source.authors} ({source.year}). {source.title}.{" "}
        <em>{source.journal}</em>
        {source.details && `, ${source.details}`}.
      </p>
      <a href={source.url} target="_blank" rel="noopener noreferrer">
        Read the original paper
      </a>
      {source.figureCredit && (
        <p className="article-source-note">{source.figureCredit}</p>
      )}
      {source.note && <p className="article-source-note">{source.note}</p>}
    </section>
  );
}
