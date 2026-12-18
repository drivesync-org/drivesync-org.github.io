import type { ReactNode } from 'react';

export function PageHeading({
  eyebrow,
  title,
  children
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return <div className="page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{children}</p></div>;
}

export function EditorialSection({id,title,children}: {id?: string; title: ReactNode; children: ReactNode}) {
 return <section className="section grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12" id={id}><h2>{title}</h2><div className="min-w-0 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-3">{children}</div></section>;
}

export function PolicySection({title,children}: {title: ReactNode; children: ReactNode}) {
 return <section><h2>{title}</h2>{children}</section>;
}

export function SectionHeading({title,description}: {title: ReactNode; description?: ReactNode}) {
 return <div className="section-heading"><h2>{title}</h2>{description && <p>{description}</p>}</div>;
}

export function CardGrid({children, columns = 3}: {children: ReactNode; columns?: 2 | 3 | 4}) {
 const layout = columns === 2 ? 'sm:grid-cols-2' : columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
 return <div className={`my-6 grid grid-cols-1 gap-3 ${layout}`}>{children}</div>;
}
