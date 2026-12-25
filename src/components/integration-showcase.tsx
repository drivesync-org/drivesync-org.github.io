import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Screenshot } from '@/components/screenshot';
import { SectionHeading } from '@/components/page-layout';
import { useI18n } from '@/i18n/useI18n';

function Feature({ image, title, tall = false, children }: { image: string; title: string; tall?: boolean; children: ReactNode }) {
 return <article className="grid items-center gap-4 lg:grid-cols-2 lg:gap-10 lg:even:[&>div:first-child]:order-last">
 <div className={`w-full ${tall ? 'mx-auto max-w-sm' : ''}`}><Screenshot src={image} title={title} description={title} plain /></div>
 <div className="min-w-0"><h3 className="mb-2!">{title}</h3>{children}</div>
 </article>;
}

export function IntegrationShowcase() {
 const {t}=useI18n();
 return <>
 <section className="section" id="gnome-shell"><SectionHeading title={t("No GNOME Shell")} description={t("Acompanhe o DriveSync na barra superior, sem abrir o aplicativo.")} />
 <div className="my-6 grid gap-10">
 <Feature image="gnome-shell-accounts.png" title={t("Contas à vista")} tall><p>{t("Veja o estado de cada conta nas configurações rápidas ou passando o mouse sobre o ícone do DriveSync.")}</p></Feature>
 <Feature image="gnome-shell-downloads.png" title={t("Progresso dos downloads")}><p>{t("Quando um arquivo demora para baixar, um pequeno painel surge da barra superior e some sozinho no fim. O quadrado interrompe o download, e o × só oculta o painel.")}</p></Feature>
 <Feature image="gnome-shell-deletions.png" title={t("Exclusões para confirmar")}><p>{t("O mesmo painel pergunta antes de mover arquivos para a lixeira. Você pode mantê-los, confirmar a exclusão ou decidir depois.")}</p></Feature>
 <Feature image="gnome-shell-preferences.png" title={t("Ícone e painel do seu jeito")} tall><p>{t("Nas preferências da extensão, escolha onde o ícone aparece e o estilo do painel: mínimo, compacto ou junto ao ícone. Você também pode desativar o painel.")}</p></Feature>
 </div>
 <p className="text-sm text-muted-foreground">{t("Os nomes de contas e arquivos aparecem quando Compartilhar detalhes de sincronização está ativado nas preferências do DriveSync.")}</p>
 <a className="text-link mt-3" href="https://github.com/drivesync-org/gnome-shell#readme">{t("Guia da extensão GNOME Shell")} <ArrowUpRight size={16}/></a>
 </section>
 <section className="section" id="nautilus"><SectionHeading title={t("No Nautilus")} description={t("Reconheça suas pastas sincronizadas no gerenciador de arquivos do GNOME.")} />
 <div className="my-6 grid gap-10">
 <Feature image="nautilus-folders.png" title={t("Pastas com o logo do serviço")}><p>{t("Cada pasta sincronizada mostra o logo do Google Drive ou do Dropbox, na cor das pastas do seu tema. Se preferir as pastas comuns, desative os logos nas preferências do DriveSync.")}</p></Feature>
 <Feature image="nautilus-files.png" title={t("O estado de cada arquivo")}><p>{t("Os ícones mostram o que está sincronizado, sincronizando, disponível somente na nuvem ou precisa da sua atenção.")}</p></Feature>
 </div>
 <p className="text-sm text-muted-foreground">{t("Os ícones de estado também dependem de Compartilhar detalhes de sincronização.")}</p>
 <a className="text-link mt-3" href="https://github.com/drivesync-org/nautilus#readme">{t("Guia da extensão Nautilus")} <ArrowUpRight size={16}/></a>
 </section>
 </>;
}
