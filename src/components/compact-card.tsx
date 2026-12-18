import type { ReactNode } from 'react';

export interface CompactCardProps {
 title: string;
 icon: ReactNode;
 subtitle?: string;
 status?: string;
 planned?: boolean;
 description?: string;
 children?: ReactNode;
 variant?: 'card' | 'step' | 'provider';
}

export function CompactCard({title, icon, subtitle, status, planned = false, description, children, variant = 'card'}: CompactCardProps) {
 return <article className={`grid min-w-0 items-center gap-x-3 gap-y-2.5 ${variant === 'provider' ? 'grid-cols-[auto_minmax(0,max-content)] justify-center content-center text-center [&>a]:justify-self-center' : 'grid-cols-[auto_minmax(0,1fr)] content-start text-left'} [&>img]:size-10 [&>img]:object-contain [&>img]:shrink-0 [&>p]:col-span-full [&>p]:m-0! [&>p]:text-sm! [&>p]:leading-relaxed [&>a]:col-span-full [&>div]:col-span-full ${variant === 'step' ? 'border-l-2 border-border py-2.5 pl-3 sm:border-l-0 sm:border-t-2 sm:px-2 sm:py-3' : 'rounded-xl border border-border bg-popover p-3.5 sm:p-4'} ${planned ? 'border-dashed' : ''}`}>
 {icon}
 <header className={variant === 'provider' ? 'min-w-0 text-left' : 'min-w-0'}><h3 className="leading-tight">{title}</h3>
 {subtitle && <span className="mt-1 block text-xs text-muted-foreground">{subtitle}</span>}
 {status && <span className={`mt-1 inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${planned ? 'bg-accent text-accent-foreground' : 'bg-muted text-foreground'}`}>{status}</span>}
 </header>
 {description && <p>{description}</p>}
 {children}
 </article>;
}
