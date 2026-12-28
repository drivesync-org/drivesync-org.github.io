import { useI18n } from '@/i18n/useI18n';
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
  const imageUrl = `${import.meta.env.BASE_URL}screenshots/${locale === 'pt-BR' ? 'pt_BR' : 'en_US'}/${src}`;

  return (
    <figure className="screenshot">
      <Dialog>
        <DialogTrigger
          render={<button className="screenshot-button" aria-label={t("Ampliar captura: {title}", { title })} />}
        >
          <img src={imageUrl} alt={title} loading={src === '01-dashboard-synchronized.png' ? 'eager' : 'lazy'} />
          {!plain && <span className="zoom-label">{t("Ampliar")} <ArrowUpRight size={14} /></span>}
        </DialogTrigger>
        <DialogContent className="max-h-[94dvh] w-[96vw] max-w-[1200px] grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-2 overflow-y-auto rounded-xl p-3 sm:max-w-[1200px] sm:p-4">
          <DialogHeader className="min-h-10 justify-center pr-12">
            <DialogTitle className="m-0! text-base! leading-snug!">{title}</DialogTitle>
            {description !== title && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          <img className="expanded-shot min-h-0 max-h-none! self-stretch" src={imageUrl} alt={title} />
        </DialogContent>
      </Dialog>
      {!plain && <figcaption>{description}</figcaption>}
    </figure>
  );
}
