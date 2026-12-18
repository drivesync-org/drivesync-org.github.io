import type { ReactNode } from 'react';

export interface CompactCardProps {
  title: string;
  icon: ReactNode;
  subtitle?: string;
  status?: string;
  planned?: boolean;
  description?: string;
  children?: ReactNode;
}

export function CompactCard({title, icon, subtitle, status, planned = false, description, children}: CompactCardProps) {
  return <article className={`download-card compact-card${planned ? ' upcoming-card' : ''}`}>
    <div className="compact-card-heading">{icon}<div><h3>{title}</h3>
      {subtitle && <span className="eyebrow">{subtitle}</span>}
      {status && <span className={`provider-status${planned ? ' upcoming' : ''}`}>{status}</span>}
    </div></div>
    {description && <p>{description}</p>}
    {children}
  </article>;
}
