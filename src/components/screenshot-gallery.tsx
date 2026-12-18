import { useI18n } from '@/i18n/useI18n';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Screenshot } from '@/components/screenshot';
interface Capture {
  title: string;
  description: string;
  wide?: string;
  compact?: string;
}
const groups = [{ title: 'Painel e contas', items: [
{ title: "Contas sincronizadas", description: "Contas sincronizadas", wide: "01-dashboard-synchronized.png" },
{ title: "Sincronização em andamento", description: "Sincronização em andamento", wide: "02-dashboard-syncing.png" },
{ title: "Detalhes da conta", description: "Detalhes da conta", wide: "03-account-details.png" },
{ title: "Histórico de operações", description: "Histórico de operações", wide: "04-operation-history.png" }
 ] }, { title: "Conflitos e segurança", items: [
{ title: "Conflitos para revisar", description: "Conflitos para revisar", wide: "05-conflict-list.png" },
{ title: "Resolver um conflito", description: "Resolver um conflito", wide: "06-conflict-resolution.png" },
{ title: "Nomes duplicados", description: "Nomes duplicados", wide: "07-duplicate-names.png" },
{ title: "Diagnóstico", description: "Diagnóstico", wide: "08-diagnostics.png" },
{ title: "Confirmar exclusões", description: "Confirmar exclusões", wide: "09-deletion-confirmation.png" }
] }];
export function ScreenshotGallery() {
  const { t, locale } = useI18n();
  useEffect(() => {
    if (window.location.hash === '#galeria') document.getElementById('galeria')?.scrollIntoView();
  }, []);
  const [groupIndex, setGroupIndex] = useState(0);
  const [captureIndex, setCaptureIndex] = useState(0);
  const format = 'wide';
  const group = groups[groupIndex];
  const capture: Capture = group.items[captureIndex];
  const selectedFormat = capture[format] ? format : capture.wide ? 'wide' : 'compact';
  const src = capture[selectedFormat]!;
  return <section className="section gallery" id="galeria" aria-labelledby="gallery-title">
    <div className="section-heading horizontal"><div><p className="eyebrow">{t("Conhe\xE7a as telas")}</p><h2 id="gallery-title">{t("O aplicativo, de perto.")}</h2></div><p>{t("Acompanhe contas, operações e situações que exigem atenção.")}</p></div>
    <div className="gallery-categories" role="group" aria-label={t("Assunto das capturas")}>{groups.map((item, index) => <Button key={item.title} variant={groupIndex === index ? 'secondary' : 'ghost'} aria-pressed={groupIndex === index} onClick={() => {
        setGroupIndex(index);
        setCaptureIndex(0);
      }}>{t(item.title)}</Button>)}</div>
    <div className="gallery-toolbar"><span>{t(group.title)} · {captureIndex + 1} {t("de")} {group.items.length}</span></div>
    <div className={`gallery-stage gallery-${selectedFormat}`}><Screenshot src={src} title={t(capture.title)} description={t(capture.description)} /></div>
    <div className="gallery-selection"><h3 aria-live="polite">{t(capture.title)}</h3><div><Button size="icon-sm" variant="outline" disabled={captureIndex === 0} aria-label={t("Captura anterior")} onClick={() => setCaptureIndex(index => index - 1)}><ArrowLeft /></Button><Button size="icon-sm" variant="outline" disabled={captureIndex === group.items.length - 1} aria-label={t("Pr\xF3xima captura")} onClick={() => setCaptureIndex(index => index + 1)}><ArrowRight /></Button></div></div>
    <div className="gallery-thumbnails" role="group" aria-label={t("Capturas de {group}", {
      group: t(group.title)
    })}>{group.items.map((item: Capture, index) => <button type="button" key={item.title} className="gallery-thumbnail" aria-pressed={captureIndex === index} onClick={() => setCaptureIndex(index)}><img src={`https://raw.githubusercontent.com/drivesync-org/drivesync/main/data/screenshots/${locale === 'pt-BR' ? 'pt_BR' : 'en_US'}/${item.wide ?? item.compact}`} alt="" loading="lazy" /><span>{t(item.title)}</span></button>)}</div>
    <p className="gallery-note">{t("Capturas da Alpha com contas fictícias e estados simulados. Demonstram a interface, sem representar operações reais no Google Drive.")}</p>
  </section>;
}
