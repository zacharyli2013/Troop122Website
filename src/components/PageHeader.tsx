interface PageHeaderProps {
  eyebrow: string;
  title: string;
  titleId?: string;
  deck?: string;
  count?: string;
  /** Slightly tighter vertical padding for the calendar and photos pages. */
  compact?: boolean;
  /** Tightest variant for the History page. */
  tight?: boolean;
}

export function PageHeader({
  eyebrow,
  title,
  titleId,
  deck,
  count,
  compact = false,
  tight = false,
}: PageHeaderProps) {
  return (
    <section
      className={`page-header${compact ? ' page-header--compact' : ''}${
        tight ? ' page-header--tight' : ''
      }`}
    >
      <div className="container page-header__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={titleId} className="display-1">
          {title}
        </h1>
        {deck && <p className="page-header__deck">{deck}</p>}
        {count && <p className="page-header__count">{count}</p>}
      </div>
    </section>
  );
}
