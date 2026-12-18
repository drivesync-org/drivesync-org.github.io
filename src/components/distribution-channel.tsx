import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/i18n/useI18n';

export function DistributionChannel({name, description, url, enabled = true}: {name: string; description?: string; url?: string; enabled?: boolean}) {
 const {t}=useI18n();
 const active=enabled && !!url;
 const content=<><span className="min-w-0"><span className="block font-semibold">{name}</span>{description && <span className="mt-1 block text-sm text-muted-foreground">{description}</span>}</span>{active ? <ArrowUpRight size={18} className="shrink-0 text-primary" aria-hidden="true"/> : <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">{t("Em breve")}</span>}</>;
 const style="flex min-h-16 min-w-0 items-center justify-between gap-3 rounded-lg border p-3 text-left";
 return active ? <a href={url} className={style+" bg-popover hover:border-primary"}>{content}</a> : <div className={style+" bg-muted/50 text-muted-foreground"} aria-disabled="true">{content}</div>;
}
