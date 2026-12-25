import { useI18n } from '@/i18n/useI18n';
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
export function Screenshot({
  src,
  title,
  description,
  plain = false
}: {
  src: string;
  title: string;
  description: string;
  /** Shows only the image, for places where the text beside it already explains it. */
  plain?: boolean;
}) {
  const { t, locale } = useI18n();
  return <figure className="screenshot"><Dialog><DialogTrigger render={<button className="screenshot-button" aria-label={t("Ampliar captura: {title}", {
        title
      })} />}><img src={`${import.meta.env.BASE_URL}screenshots/${locale === 'pt-BR' ? 'pt_BR' : 'en_US'}/${src}`} alt={title} loading={src === '01-dashboard-synchronized.png' ? 'eager' : 'lazy'} />{!plain && <span className="zoom-label">{t("Ampliar")} <ArrowUpRight size={14} /></span>}</DialogTrigger><DialogContent className="max-h-[92dvh] w-[94vw] max-w-[1200px] overflow-y-auto sm:max-w-[1200px]"><DialogTitle>{title}</DialogTitle><DialogDescription>{description}</DialogDescription><img className="expanded-shot" src={`${import.meta.env.BASE_URL}screenshots/${locale === 'pt-BR' ? 'pt_BR' : 'en_US'}/${src}`} alt={title} /></DialogContent></Dialog>{!plain && <figcaption>{description}</figcaption>}</figure>;
}
