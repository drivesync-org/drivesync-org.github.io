import { ArrowUpRight } from 'lucide-react';
import { CompactCard } from '@/components/compact-card';
import { CardGrid, SectionHeading } from '@/components/page-layout';
import { useI18n } from '@/i18n/useI18n';

const base = import.meta.env.BASE_URL;
const zapzapUrl = 'https://rtosta.com/zapzap/';
const gtasksUrl = 'https://flathub.org/apps/io.github.rafatosta.gtasks';

export function OtherApps() {
  const { t } = useI18n();
  return <section className="section" id="outros-aplicativos">
    <SectionHeading title={t("Outros aplicativos")} description={t("Do mesmo autor do DriveSync, também gratuitos e de código aberto.")} />
    <CardGrid columns={2}>
      <CompactCard title="ZapZap" icon={<img src={`${base}icons/zapzap.png`} alt="" width="48" height="48" />} description={t("Cliente não oficial do WhatsApp em janela própria, com várias contas e notificações do sistema. Para Linux, Windows e macOS.")}>
        <a className="text-link" href={zapzapUrl}>{t("Conhecer o ZapZap")} <ArrowUpRight size={16} /></a>
      </CompactCard>
      <CompactCard title="GTasks" icon={<img src={`${base}icons/gtasks.png`} alt="" width="48" height="48" />} description={t("Suas listas locais e do Google Tasks em um só lugar, com datas, notas e subtarefas. Para GNOME e KDE Plasma.")}>
        <a className="text-link" href={gtasksUrl}>{t("Ver o GTasks no Flathub")} <ArrowUpRight size={16} /></a>
      </CompactCard>
    </CardGrid>
  </section>;
}

export function OtherAppsFooterGroup() {
  const { t } = useI18n();
  return <div><h3>{t("Outros aplicativos")}</h3><a href={zapzapUrl}>ZapZap</a><a href={gtasksUrl}>GTasks</a></div>;
}
