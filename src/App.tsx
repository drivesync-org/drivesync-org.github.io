import { References } from '@/components/references';
import { ArchitectureOverview } from '@/components/architecture-overview';
import { ApiOverview } from '@/components/api-overview';
import { DistributionChannel } from '@/components/distribution-channel';
import { PageHeading, EditorialSection, PolicySection, SectionHeading, CardGrid } from '@/components/page-layout';
import { CompactCard } from '@/components/compact-card';
import { ThemeShowcase } from '@/components/theme-showcase';
import { IntegrationShowcase } from '@/components/integration-showcase';
import { OtherApps, OtherAppsFooterGroup } from '@/components/other-apps';
import { providers } from '@/providers';
import { useLatestRelease } from '@/latest-release';
import { useI18n } from '@/i18n/useI18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Code2, Download, Heart, Moon, Sun, Languages, Package, FlaskConical, Bug, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Screenshot } from '@/components/screenshot';
import { ScreenshotGallery } from '@/components/screenshot-gallery';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MobileNavigation } from '@/components/mobile-navigation';
function Github({ size = 24 }: { size?: number }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>;
}
const base = import.meta.env.BASE_URL;
const repo = 'https://github.com/drivesync-org/drivesync';
const organization = 'https://github.com/drivesync-org';
const latestReleaseUrl = `${repo}/releases/latest`;
const installer = `${repo}/actions/workflows/production-flatpak.yml`;
const pages = [{
  id: 'app',
  label: 'Aplicativo',
  path: ''
}, {
  id: 'download',
  label: 'Download',
  path: 'download/'
}, {
  id: 'getting-started',
  label: 'Primeiros passos',
  path: 'primeiros-passos/'
}, {
  id: 'integrations',
  label: 'Integrações',
  path: 'integracoes/'
}, {
  id: 'development',
  label: 'Desenvolvedores',
  path: 'desenvolvimento/'
}, {
  id: 'references',
  label: 'Referências',
  path: 'referencias/'
}, {
  id: 'donations',
  label: 'Doações',
  path: 'doacoes/'
}, {
  id: 'privacy',
  label: 'Privacidade',
  path: 'privacidade/'
}, {
  id: 'terms',
  label: 'Termos de Serviço',
  path: 'termos/'
}];
const page = pages.find(item => item.path && window.location.pathname.replace(base, '').startsWith(item.path)) ?? pages[0];
function RepositoryLink({
  children
}: {
  children?: React.ReactNode;
}) {
  const {
    t
  } = useI18n();
  return <a className="text-link" href={repo}>{children ?? t("Ver no GitHub")}<ArrowUpRight size={16} /></a>;
}
function ReleaseVersion() {
  const release = useLatestRelease();
  return release && <> · <a className="underline" href={release.url}>{release.version}</a></>;
}
function LatestReleaseLine() {
  const { t, locale } = useI18n();
  const release = useLatestRelease();
  const date = release && new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(new Date(release.publishedAt));
  // The line keeps its height while loading so the page does not shift.
  return <p className="m-0! min-h-6 text-sm text-muted-foreground">{release && <a className="underline" href={release.url}>{t("Última versão: {version}, de {date}", { version: release.version, date: date ?? '' })}</a>}</p>;
}
function Application() {
  const {
    t
  } = useI18n();
  return <>
    <section className="hero"><h1>{t("Seus arquivos na nuvem,")}<br /><span>{t("sempre com você.")}</span></h1><p className="my-5! flex items-center justify-center gap-2 text-sm text-muted-foreground"><span className="status-dot" aria-hidden="true"/> <span>{t("Código aberto · Linux")}<ReleaseVersion /></span></p><p className="lede">{t("Sincronize seus arquivos entre a nuvem e seu computador, com múltiplas contas e controle sobre o armazenamento local.")}</p><div className="mt-7 flex flex-col items-center gap-4"><Button nativeButton={false} size="lg" render={<a href={`${base}download/`} />}>{t("Download")} <Download /></Button><div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"><a className="text-link" href={`${base}primeiros-passos/`}>{t("Primeiros passos")} <ArrowUpRight size={16} /></a><RepositoryLink /><a className="text-link" href={`${base}desenvolvimento/`}>{t("Para desenvolvedores")} <ArrowUpRight size={16} /></a></div></div></section>
    <ScreenshotGallery />
    <section className="section" id="provedores"><SectionHeading title={<>{t("Provedores de armazenamento")}</>} description={<>{t("Serviços de armazenamento que você pode conectar ao DriveSync.")}</>}/><CardGrid>{providers.map(({name, icon, available}) => <CompactCard key={name} variant="provider" title={name} planned={!available} status={available ? t("Disponível") : t("Em breve")} icon={<img className="object-contain" src={`${base}icons/${icon}`} alt="" width="48" height="48"/>}/>)}</CardGrid></section><section id="funcionalidades" className="section feature-section"><div className="section-heading"><p className="eyebrow">{t("O aplicativo")}</p><h2>{t("Menos dist\xE2ncia entre")}<br />{t("a nuvem e seus arquivos.")}</h2></div><div className="feature-list">{[['Mais de uma conta', 'Conecte contas com configurações independentes. Escolha uma pasta remota e uma pasta local para cada conta.'], ["Modos de sincronização", "Escolha sincronização bidirecional, somente download ou somente upload."], ["Arquivos sob demanda", "Economize espaço mantendo arquivos somente na nuvem e baixando-os quando precisar. Abra documentos do Google Workspace, do Dropbox Paper e do OneNote no navegador."], ["Conflitos e exclusões", "Revise conflitos e confirme exclusões recuperáveis conforme as permissões, configurações e verificações de segurança."], ['Atividade à vista', 'Acompanhe o progresso e o histórico. Pause ou retome uma sincronização e escolha entre verificações periódicas ou manuais.'], ["Sincronização em segundo plano", "Mantenha seus arquivos sincronizados mesmo com a janela fechada."], ["Arquivos grandes", "Continue um download de onde ele parou quando a conexão cai ou o DriveSync é fechado."], ["Detecção automática de alterações", "Pastas com acesso direto permitem detectar alterações locais imediatamente."], ["Controle de desempenho", "Configure intervalos de verificação, operações simultâneas e limites de transferência."], ["Rede e energia", "Configure pausas automáticas em conexões limitadas, na bateria ou no modo de economia de energia."]].map(([title, text]) => <article key={title}><Check size={18} /><div><h3>{t(title)}</h3><p>{t(text)}</p></div></article>)}</div></section>
    
    <ThemeShowcase />

    <section className="section" id="primeiros-passos"><h2>{t("Primeiros passos")}</h2><CardGrid columns={4}>{[["Instalação","Baixe o arquivo para seu ambiente na página de download e siga as instruções de instalação. Depois, abra o DriveSync pelo menu de aplicativos."],["Conecte sua conta","Escolha o serviço de armazenamento e autorize o acesso no navegador. Contas do Google requerem credenciais OAuth pessoais; as do Dropbox e do OneDrive, só o login."],["Escolha as pastas","Selecione as pastas local e remota e a direção da sincronização."],["Inicie a sincronização","Acompanhe o progresso no painel do aplicativo."]].map(([title,description],i)=><CompactCard key={title} title={t(title)} variant="step" icon={<span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent font-bold text-primary">{i+1}</span>} description={t(description)}/>)}</CardGrid><Button nativeButton={false} render={<a href={base+"primeiros-passos/"} />}>{t("Ver guia completo")} <ArrowRight size={16}/></Button></section>
    
    <IntegrationCards />
    
    <section className="section closing" id="apoio"><div><p className="eyebrow">{t("Projeto independente")}</p><h2>{t("Apoie o projeto")}</h2><p>{t("Um relato bem descrito, um teste cuidadoso ou uma contribui\xE7\xE3o ajudam o projeto a avan\xE7ar.")}</p></div><div className="closing-links"><a href="https://ko-fi.com/rafaeltosta">Ko-fi <Heart size={20}/></a><a href={`${base}desenvolvimento/`}>{t("Contribuir com o projeto")} <Code2 size={20} /></a><a href={`${base}doacoes/`}>{t("Apoiar com uma doa\xE7\xE3o")} <Heart size={20} /></a></div></section>
    <FAQ /><section className="section final-cta"><h2>{t("Pronto para começar?")}</h2><Button nativeButton={false} size="lg" render={<a href={base+"download/"} />}>{t("Download")} <Download /></Button><a className="text-link" href={base+"primeiros-passos/"}>{t("Primeiros passos")} <ArrowRight size={16}/></a></section>
    <OtherApps />
  </>;
}
function DesktopIntegrationGrid({download = false}: {download?: boolean}) {
 const {t}=useI18n();
 return <CardGrid>
 <CompactCard title={t("Extensão GNOME Shell")} subtitle={t("Ambientes desktop")} icon={<img className="dark:invert" src={base+"icons/gnome.svg"} alt="" width="48" height="48"/>} description={t("Acompanhe contas e downloads na barra superior do GNOME e responda a exclusões sem abrir o aplicativo.")}>{download && <ExtensionChannels repository="gnome-shell"/>}</CompactCard>
 <CompactCard title="Nautilus" subtitle={t("Gerenciadores de arquivos")} icon={<img className="object-contain" src={base+"icons/nautilus.svg"} alt="" width="48" height="48"/>} description={t("Veja o logo do serviço nas pastas sincronizadas e o estado de cada arquivo, e acesse o DriveSync pelo Nautilus.")}>{download && <ExtensionChannels repository="nautilus"/>}</CompactCard>
 <CompactCard title="Dolphin" subtitle={t("Gerenciadores de arquivos")} icon={<img className="object-contain" src={base+"icons/dolphin.svg"} alt="" width="48" height="48"/>} description={t("Veja o logo do serviço nas pastas sincronizadas e o estado de cada arquivo, e acesse o DriveSync pelo menu do Dolphin.")}>{download && <ExtensionChannels repository="dolphin"/>}</CompactCard>
 </CardGrid>;
}
function IntegrationCards() { const {t}=useI18n(); return <section className="section" id="integracoes"><SectionHeading title={<>{t("Integrações com o desktop")}</>} description={<>{t("As extensões são opcionais e complementam o aplicativo principal.")}</>}/><DesktopIntegrationGrid /><a className="text-link" href={page.id === "integrations" ? `${base}download/#desktop-integrations-title` : `${base}integracoes/`}>{t(page.id === "integrations" ? "Instalar as integrações" : "Conhecer as integrações")} <ArrowRight size={16} /></a><div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-6 [&>svg]:text-primary [&_h3]:mb-2"><Code2 size={28} aria-hidden="true"/><div><h3>{t("Desenvolva sua própria integração")}</h3><p>{t("Aplicativos de terceiros podem integrar-se ao DriveSync por meio de suas APIs D-Bus, respeitando as permissões e os recursos disponibilizados pelo aplicativo.")}</p><a className="text-link" href={`${repo}/blob/main/docs/DBUS_API.md`}>{t("Documentação das APIs D-Bus")} <ArrowUpRight size={16}/></a></div></div></section>; }
function Integrations() { const {t}=useI18n(); return <><PageHeading eyebrow={t("Integrações")} title={t("Integrações com o desktop")}>{t("As extensões são opcionais e complementam o aplicativo principal.")}</PageHeading><IntegrationShowcase /><IntegrationCards /></>; }
function SupportedServicesAnswer() {
 const {t, locale}=useI18n();
 const names = (available: boolean) => new Intl.ListFormat(locale).format(providers.filter(provider => provider.available === available).map(provider => provider.name));
 const soon = names(false);
 return <>{t("Disponível na versão atual: {services}.", {services: names(true)})}{soon && <> {t("Em breve: {services}.", {services: soon})}</>}</>;
}
function FAQ() { const {t}=useI18n(); return <section className="section faq" id="faq"><h2>{t("Perguntas frequentes")}</h2><Accordion><AccordionItem value="services"><AccordionTrigger>{t("Quais serviços de armazenamento são suportados?")}</AccordionTrigger><AccordionContent><SupportedServicesAnswer /></AccordionContent></AccordionItem>{[['O aplicativo exige GNOME?', 'Não. O GNOME é o ambiente principal, e o aplicativo também tem temas para KDE Plasma, Xfce e Linux Mint. Fora do GNOME, recursos como segundo plano e início com a sessão dependem dos serviços do sistema.'], ["Onde encontro as versões disponíveis?", "Consulte a página de download e as notas de cada versão no GitHub Releases. Compilações de desenvolvimento também podem estar disponíveis no GitHub Actions."], ["A sincronização bidirecional já está disponível?", "Sim, para arquivos e operações compatíveis. Operações não suportadas ou incertas podem exigir intervenção."], ["Preciso instalar extensões?", "Não. As extensões são opcionais."], ["O DriveSync é gratuito?", "Sim. É software livre sob GPL-3.0-only."], ["Preciso deixar a janela aberta?", "Não. A sincronização funciona em segundo plano."], ["Posso conectar uma conta institucional?", "Contas institucionais podem ter restrições adicionais. Cada conta do Google requer credenciais OAuth pessoais. Contas de trabalho ou escola do OneDrive podem entrar, mas ainda não foram testadas, e o administrador talvez precise aprovar o DriveSync."], ["O DriveSync substitui um backup?", "Não. Mantenha backups independentes e teste inicialmente com arquivos que possa recriar."]].map(([question, answer]) => <AccordionItem value={question} key={question}><AccordionTrigger>{t(question)}</AccordionTrigger><AccordionContent>{t(answer)}</AccordionContent></AccordionItem>)}</Accordion></section>; }
function Development() {
 const {t}=useI18n();
 return <>
 <PageHeading eyebrow={t("Desenvolvedores")} title={t("Contribua com o DriveSync")}>{t("Conheça a organização do projeto e participe do desenvolvimento de um software livre de sincronização de arquivos.")}</PageHeading>
 <ArchitectureOverview />
 <section className="section"><h2>{t("Formas de contribuir")}</h2><p className="lede">{t("Atualmente, os pacotes das extensões disponíveis são RPM. Outros formatos e distribuições precisam de colaboradores.")}</p><CardGrid columns={2}><CompactCard title={t("Traduções")} icon={<Languages size={24}/>} description={t("Traduza o aplicativo, as extensões, o site e a documentação.")}><a className="text-link" href={repo+"/issues"}>{t("Ver issues")} <ArrowUpRight size={16}/></a></CompactCard><CompactCard title={t("Empacotamento")} icon={<Package size={24}/>} status={t("Colaboração necessária")} description={t("Ajude a disponibilizar as extensões GNOME Shell, Nautilus e Dolphin em formatos além do RPM, como DEB e pacotes para outras distribuições.")}><a className="text-link" href={organization}>{t("Ver no GitHub")} <ArrowUpRight size={16}/></a></CompactCard><CompactCard title={t("Testes")} icon={<FlaskConical size={24}/>} description={t("Teste a instalação, a sincronização e as integrações em diferentes distribuições e ambientes gráficos.")}><a className="text-link" href={repo+"/issues"}>{t("Ver issues")} <ArrowUpRight size={16}/></a></CompactCard><CompactCard title={t("Relatos de problemas")} icon={<Bug size={24}/>} description={t("Abra issues com passos para reproduzir, comportamento esperado e observado, sem expor dados pessoais.")}><a className="text-link" href={repo+"/issues"}>{t("Ver issues")} <ArrowUpRight size={16}/></a></CompactCard><CompactCard title={t("Código e integrações")} icon={<Code2 size={24}/>} description={t("Colabore com novos provedores, extensões, correções e melhorias na Engine ou na interface.")}><a className="text-link" href={repo+"/issues"}>{t("Ver issues")} <ArrowUpRight size={16}/></a></CompactCard><CompactCard title={t("Documentação")} icon={<BookOpen size={24}/>} description={t("Melhore guias de instalação, configuração, uso e desenvolvimento.")}><a className="text-link" href={repo+"/issues"}>{t("Ver issues")} <ArrowUpRight size={16}/></a></CompactCard></CardGrid><p>{t("Contribuições de código, testes, traduções, documentação e integrações são bem-vindas. Discuta mudanças significativas em uma issue antes de implementar. Mantenha as alterações focadas e descreva os testes e limitações no pull request.")}</p><a className="text-link" href={repo+"/blob/main/CONTRIBUTING.md"}>{t("Diretrizes de contribuição")} <ArrowUpRight size={16}/></a></section>
 <EditorialSection title={t("Inteligência artificial no desenvolvimento")}><p>{t("Contribuições assistidas por IA são aceitas. O colaborador deve compreender, revisar e validar o código, respeitar a arquitetura e os contratos do projeto e preservar a segurança dos dados. Informe os testes realizados e as limitações conhecidas.")}</p><a className="text-link" href={repo+"/blob/main/AGENTS.md"}>{t("Instruções para agentes de IA")} <ArrowUpRight size={16}/></a></EditorialSection>
 <ApiOverview /><section className="section"><a className="text-link" href={`${base}referencias/`}>{t("Referências técnicas e bibliográficas")} <ArrowUpRight size={16}/></a></section>
 <section className="section"><h2>{t("Documentação técnica")}</h2><CardGrid columns={2}>
 <DistributionChannel name={t("Guia de desenvolvimento")} url={repo+"/blob/main/docs/DEVELOPMENT.md"}/>
<DistributionChannel name={t("Diretrizes de contribuição")} url={repo+"/blob/main/CONTRIBUTING.md"}/>
<DistributionChannel name={t("Instruções para agentes de IA")} url={repo+"/blob/main/AGENTS.md"}/>
<DistributionChannel name={t("Validação e testes")} url={repo+"/blob/main/docs/VALIDATION.md"}/>
<DistributionChannel name={t("Consultar documentação da API")} url={repo+"/blob/main/docs/DBUS_API.md"}/>
<DistributionChannel name={t("Índice da documentação")} url={repo+"/blob/main/docs/README.md"}/>
 </CardGrid></section>
 </>;
}

function ExtensionChannels({repository}: {repository: 'gnome-shell' | 'nautilus' | 'dolphin'}) {
 const {t}=useI18n();
 return <div className="grid min-w-0 gap-2">
 <DistributionChannel name="GitHub Releases" description={t("Pacotes RPM e checksums")} url={organization+"/"+repository+"/releases"}/>
 <DistributionChannel name="Fedora COPR" description={t("Repositório de pacotes para Fedora")} url="https://copr.fedorainfracloud.org/coprs/rafatosta/drivesync/"/>
 </div>;
}

function Downloads() {
  const { t } = useI18n();
  const release = useLatestRelease();
  return <>
    <PageHeading eyebrow={t("Download")} title={t("Instale o DriveSync.")}>{t("Escolha o aplicativo para Linux e as integrações opcionais para seu ambiente de trabalho.")}</PageHeading>
    <section aria-labelledby="download-app-title" className="section">
      <div className="flex items-center gap-4"><img src={base+"icon.svg"} alt="" width="64" height="64"/><header><h2 id="download-app-title" className="mb-1!">{t("Aplicativo principal")}</h2><p className="m-0!">{t("Flatpak para Linux x86_64.")}</p><LatestReleaseLine /></header></div>
      <div className="my-6">
        <DistributionChannel name="Flatpak" description={t("Um único arquivo para GNOME, KDE Plasma e outros ambientes")} url={release?.flatpak?.url ?? latestReleaseUrl}/>
      </div>
      <h3>{t("Outros canais")}</h3>
      <CardGrid>
        <DistributionChannel name="GitHub Releases" description={t("Pacotes publicados e notas das versões")} url={repo+"/releases"}/>
        <DistributionChannel name="Flathub" description={t("Instalação e atualizações pela loja de aplicativos")} enabled={false}/>
        <DistributionChannel name="GitHub Actions" description={t("Compilações de desenvolvimento; exigem login no GitHub")} url={installer}/>
      </CardGrid>
    </section>
    <section className="section" aria-labelledby="desktop-integrations-title"><h2 id="desktop-integrations-title">{t("Integrações com o desktop")}</h2><p>{t("As extensões são opcionais e complementam o aplicativo principal.")}</p>
      <DesktopIntegrationGrid download />
    </section>
    <EditorialSection title={<>{t("Instalação")}</>}><p>{t("Abra um terminal na pasta do download e execute:")}</p><pre className="my-3 overflow-x-auto rounded-lg border border-border bg-muted p-3 text-sm"><code>{`flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo\nflatpak install --user ./${release?.flatpak?.name ?? 'DriveSync-*-x86_64.flatpak'}`}</code></pre><p>{t("Os arquivos são públicos e não exigem conta no GitHub. O checksum de cada um está no GitHub Releases.")}</p><p>{t("Esses pacotes não se atualizam sozinhos. O DriveSync avisa na barra lateral quando há uma nova versão: feche-o em Sair, baixe o arquivo novo e instale da mesma forma. Suas contas e configurações são mantidas.")}</p><p>{t("Requisitos: Linux x86_64 com Flatpak, Secret Service e XDG Desktop Portal. O runtime do GNOME é instalado automaticamente pelo Flatpak quando necessário. A pasta local sugerida é ~/DriveSync/<conta>. Outras pastas podem exigir acesso pelo portal ou permissões adicionais.")}</p><p><a className="text-link" href={`${repo}/blob/main/docs/USER_GUIDE.md#update-or-uninstall`}>{t("Como atualizar ou remover versões antigas")} <ArrowUpRight size={16} /></a></p><a className="text-link" href={`${repo}/blob/main/docs/USER_GUIDE.md`}>{t("Guia de instalação e atualização")} <ArrowUpRight size={16} /></a></EditorialSection>
<EditorialSection id="oauth" title={<>{t("Primeiros passos")}</>}><p>{t("Após instalar, siga o guia de configuração para conectar sua conta e iniciar a sincronização.")}</p><a className="text-link" href={`${base}primeiros-passos/#oauth`}>{t("Configurar o DriveSync")} <ArrowUpRight size={16} /></a></EditorialSection>

  </>;
}

function GettingStarted() {
 const { t } = useI18n();
 return <><PageHeading eyebrow={t("Primeiros passos")} title={t("Configure o DriveSync.")}>{t("Da instalação à primeira sincronização: configure o DriveSync passo a passo.")}</PageHeading>
 <EditorialSection id="instalacao" title={<>1. {t("Instalação")}</>}><p>{t("Baixe o arquivo para seu ambiente na página de download e siga as instruções de instalação. Depois, abra o DriveSync pelo menu de aplicativos.")}</p><a className="text-link" href={`${base}download/`}>{t("Ir para downloads")} <ArrowUpRight size={16} /></a></EditorialSection>
     <EditorialSection id="oauth" title={<>2. {t("Conecte sua conta")}</>}><p>{t("Escolha Google Drive, Dropbox ou OneDrive ao adicionar uma conta. O DriveSync mostra os passos de cada serviço.")}</p><h3>Dropbox</h3><p className="mb-6">{t("Entre no Dropbox pelo navegador, autorize o acesso e volte ao DriveSync. Não é preciso criar credenciais. A pasta local sugerida termina em (Dropbox), para não se misturar com uma conta do Google de mesmo endereço.")}</p><h3>OneDrive</h3><p>{t("Entre na sua conta Microsoft pelo navegador, autorize o acesso e volte ao DriveSync. Não é preciso criar credenciais. A pasta local sugerida termina em (OneDrive).")}</p><p className="mb-6">{t("O OneDrive foi testado com contas pessoais. Contas de trabalho ou escola também podem entrar, mas ainda não foram testadas, e o administrador talvez precise aprovar o DriveSync.")}</p><h3>{t("Google Drive: credenciais OAuth pessoais")}</h3><ol><li>{t("No DriveSync, adicione uma conta do Google, leia o guia e selecione Criar credenciais pessoais.")}</li><li>{t("No Google, use a conta que deseja sincronizar e crie um cliente OAuth Desktop em modo Personal.")}</li><li>{t("Baixe o JSON, importe as credenciais no DriveSync e autorize o acesso no navegador.")}</li><li>{t("Habilite a Google Drive API no mesmo projeto, verifique no DriveSync e escolha as pastas e preferências de sincronização.")}</li><li>{t("Verifique a API antes de avançar. Se a conta institucional bloquear o acesso, consulte o administrador.")}</li></ol><p>{t("Cada conta do Google precisa de suas próprias credenciais; a mesma conta pode reutilizá-las em outro computador. Guarde o JSON em segurança. O DriveSync não inclui um cliente OAuth compartilhado do Google, e o modo Personal não representa certificação pelo Google.")}</p><p><a className="text-link" href={`${repo}/blob/main/docs/GOOGLE_CREDENTIALS.md`}>{t("Guia de credenciais OAuth")} <ArrowUpRight size={16} /></a></p><a className="text-link" href="https://console.cloud.google.com/auth/overview">Google Auth Platform <ArrowUpRight size={16} /></a></EditorialSection>
 <EditorialSection id="pastas" title={<>3. {t("Seleção de pastas")}</>}><p>{t("Escolha uma pasta remota e uma pasta local para cada conta. A pasta sugerida ~/DriveSync/<conta> permite detecção imediata de alterações locais. Outras pastas usam o portal de documentos e verificações periódicas, salvo quando há acesso direto concedido.")}</p><a className="text-link" href={`${repo}/blob/main/docs/USER_GUIDE.md#local-folder-and-change-detection`}>{t("Saiba mais sobre acesso às pastas")} <ArrowUpRight size={16} /></a></EditorialSection>
 <EditorialSection id="sincronizacao" title={<>4. {t("Configuração da sincronização")}</>}><p>{t("Escolha sincronização bidirecional, somente download ou somente upload. Ative arquivos sob demanda se quiser economizar espaço. Revise as preferências de exclusão e confirmação antes de iniciar.")}</p><p>{t("Conclua a configuração e acompanhe o painel até que a conta esteja sincronizada. Revise eventuais conflitos e mantenha backups independentes.")}</p><Screenshot src="01-dashboard-synchronized.png" title={t("Contas sincronizadas")} description={t("Exemplo do painel após a sincronização.")} /></EditorialSection>
 <EditorialSection id="integracoes" title={<>5. {t("Integração com o desktop")}</>}><p>{t("As extensões são opcionais. No GNOME, instale a extensão GNOME Shell para acompanhar as contas e a integração Nautilus para visualizar estados dos arquivos. No KDE Plasma, instale a integração Dolphin. Ative Compartilhar detalhes de sincronização nas preferências quando necessário.")}</p><a className="text-link" href={`${base}download/#desktop-integrations-title`}>{t("Conhecer as integrações")} <ArrowUpRight size={16} /></a></EditorialSection>
 </>;
}

function Donations() {
  const { t } = useI18n();
  const methods = [
    { name: 'GitHub Sponsors', url: 'https://github.com/sponsors/rafatosta' },
    { name: 'Ko-fi', url: 'https://ko-fi.com/rafaeltosta' },
    { name: 'PayPal', url: 'https://www.paypal.com/donate/?business=E7R4BVR45GRC2' },
    { name: 'Wise', url: 'https://wise.com/pay/me/rafaelt2487' },
    { name: 'Pix', url: 'https://nubank.com.br/pagar/3c3r2/LS2hiJJKzv' },
  ];
  return <><PageHeading eyebrow={t("Apoie o DriveSync")} title={t("Ajude o projeto a continuar.")}>{t("O DriveSync é gratuito, de código aberto e mantido de forma independente. Sua contribuição ajuda a financiar o desenvolvimento, os testes e a manutenção.")}</PageHeading>
    <section className="grid grid-cols-1 gap-4 rounded-xl border-t-3 border-primary bg-muted p-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:p-7 [&>svg]:text-primary [&_p]:mb-4"><Heart size={28} strokeWidth={1.5} /><div><h2>{t("Escolha como apoiar o DriveSync")}</h2><p>{t("As doações são realizadas em plataformas externas. Escolha um dos meios abaixo para contribuir voluntariamente.")}</p><div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">{methods.map(method => <a className="donation-method" key={method.name} href={method.url} target="_blank" rel="noopener noreferrer"><span>{method.name}</span><ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{t("Abre em uma nova aba")}</span></a>)}</div><p className="donation-note">{t("Ao escolher um meio de doação, você será direcionado ao respectivo serviço, sujeito à política de privacidade dele. O DriveSync não processa pagamentos.")}</p></div></section>
    <EditorialSection title={<>{t("O que o apoio viabiliza")}</>}><h3>{t("Tempo para desenvolver")}</h3><p>{t("Investigar problemas, corrigir falhas e evoluir o aplicativo.")}</p><h3>{t("Testes e documentação")}</h3><p>{t("Validar fluxos reais, melhorar as instruções e acompanhar a experiência em diferentes desktops Linux.")}</p><h3>{t("Manutenção contínua")}</h3><p>{t("Acompanhar dependências e relatos de problemas ao longo do tempo.")}</p></EditorialSection><EditorialSection title={<>{t("Uma contribuição voluntária")}</>}><p>{t("Doar não compra funcionalidades, suporte prioritário ou prazos de entrega. O apoio financeiro é opcional e não condiciona o acesso ao código.")}</p><p>{t("Você também pode ajudar com testes, relatos de problemas e contribuições ao código.")} <a className="text-link" href={`${base}desenvolvimento/`}>{t("Conhecer outras formas de apoiar")} <ArrowRight size={16} /></a></p></EditorialSection></>;
}
function Privacy() {
  const {
    t
  } = useI18n();
  return <><PageHeading eyebrow={t("Privacidade · Atualizada em 28 de dezembro de 2026")} title={t("Seus dados e o DriveSync.")}>{t("Esta política descreve o tratamento de informações pelo site e pelo aplicativo DriveSync, projeto independente mantido por rafatosta.")}</PageHeading><div className="policy mx-auto">
    <PolicySection title={<>{t("1. Este site")}</>}><p>{t("O site apresenta o aplicativo, o desenvolvimento e as formas de apoio. Ele não solicita login em serviços de armazenamento, não acessa seus arquivos na nuvem e não contém formulários, processamento de pagamentos ou ferramentas de análise de audiência.")}</p><p>{t("O site não define cookies de rastreamento. As preferências de tema e idioma são salvas no armazenamento local do navegador; você pode removê-las nas configurações do navegador. Fontes, ícones e imagens são servidos junto com o site.")}</p><p>{t("A hospedagem \xE9 feita no GitHub Pages. O GitHub pode tratar dados t\xE9cnicos das requisi\xE7\xF5es, como endere\xE7o IP, conforme sua")} <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">{t("pol\xEDtica de privacidade")}</a>{t(". Links externos levam a servi\xE7os com suas pr\xF3prias pol\xEDticas.")}</p></PolicySection>
    <p>{t("O site consulta a API pública do GitHub para informar a última versão disponível. Essa consulta pode compartilhar dados técnicos da requisição, como o endereço IP, com o GitHub. O resultado fica no armazenamento de sessão do navegador até você fechar a aba.")}</p><PolicySection title={<>{t("2. Conexão com os serviços de armazenamento")}</>}><p>{t("A conexão no aplicativo acontece pelo navegador, usando OAuth. O DriveSync não solicita sua senha do Google, do Dropbox ou da Microsoft. O aplicativo recebe tokens de autorização e informações da conta, como identificador, e-mail e nome quando fornecidos pelo serviço, para identificar a conta conectada.")}</p><p>{t("No Google, o aplicativo solicita os escopos")} <code>{t("openid")}</code>, <code>{t("email")}</code>, <code>profile</code> {t("e")} <code>{t("https://www.googleapis.com/auth/drive")}</code>{t(". O \xFAltimo permite acesso amplo ao Google Drive. Escolher uma pasta ou desativar uploads limita o comportamento do aplicativo, mas n\xE3o reduz o alcance da autoriza\xE7\xE3o concedida ao token.")}</p><p>{t("No Dropbox, o aplicativo solicita os escopos")} <code>account_info.read</code>, <code>files.metadata.read</code>, <code>files.metadata.write</code>, <code>files.content.read</code> {t("e")} <code>files.content.write</code>{t(". Eles permitem ler as informações da conta e ler e alterar os arquivos do Dropbox. Aqui também, escolher uma pasta não reduz o alcance da autorização.")}</p><p>{t("No OneDrive, o aplicativo solicita os escopos")} <code>User.Read</code>, <code>Files.ReadWrite</code> {t("e")} <code>offline_access</code>{t(". Eles permitem ler o perfil da conta, ler e alterar os arquivos do OneDrive e manter o acesso sem um novo login. Escolher uma pasta também não reduz o alcance da autorização.")}</p></PolicySection>
    <p>{t("As credenciais OAuth do Google e os tokens de todas as contas são armazenados exclusivamente no Secret Service do desktop, sem cópia do JSON importado ou alternativa em texto simples. A autorização ocorre diretamente com o Google, o Dropbox ou a Microsoft.")}</p>
    <PolicySection title={<>{t("3. Dados utilizados pelo aplicativo")}</>}><p>{t("Para listar pastas e transferir arquivos, o aplicativo utiliza metadados como nomes, identificadores, tamanhos, tipos, versões e estrutura de pastas, além do conteúdo dos arquivos envolvidos nas transferências configuradas. Documentos on-line, como os do Google Workspace, do Dropbox Paper e do OneNote, podem ser representados localmente por links.")}</p><p>{t("Tokens s\xE3o armazenados no cofre de credenciais do sistema. Configura\xE7\xF5es de conta, pastas selecionadas e estado de sincroniza\xE7\xE3o s\xE3o mantidos localmente, assim como os arquivos baixados e as vers\xF5es preservadas. Esses dados s\xE3o usados para autentica\xE7\xE3o, execu\xE7\xE3o, acompanhamento e recupera\xE7\xE3o das opera\xE7\xF5es.")}</p></PolicySection>
    <PolicySection title={<>{t("4. Comunica\xE7\xE3o e compartilhamento")}</>}><p>{t("O aplicativo se comunica com os serviços de autenticação e APIs do Google, do Dropbox e da Microsoft, conforme as contas conectadas, para executar as funções solicitadas. Também consulta a API do GitHub no máximo uma vez por dia, enquanto a janela está em uso, para saber se há uma nova versão, sem enviar informações de contas ou arquivos. O projeto não opera um servidor intermediário para receber o conteúdo sincronizado e não inclui envio automático de arquivos ou registros ao mantenedor.")}</p><p>{t("Os dados acessados por meio das APIs do Google, do Dropbox e da Microsoft são usados para as funções do aplicativo, não para publicidade, venda de dados ou treinamento de modelos de IA. O uso de agentes de IA no desenvolvimento do código não implica envio dos arquivos dos usuários a esses agentes.")}</p></PolicySection>
    <p>{t("As interfaces D-Bus de monitoramento compartilham nomes e caminhos somente quando Compartilhar detalhes de sincronização está ativado. A interface Engine1 permite que processos da mesma sessão consultem dados de contas e gerenciem operações independentemente dessa preferência. Nenhuma interface fornece tokens ou segredos OAuth.")}</p>
    <PolicySection title={<>{t("5. Desconex\xE3o, reten\xE7\xE3o e remo\xE7\xE3o")}</>}><p>{t("A desconexão no aplicativo remove as credenciais locais e as configurações da conta, sem apagar seus arquivos pessoais. Ela não equivale a revogar a autorização no serviço. Para revogar o acesso, visite as")} <a href="https://myaccount.google.com/connections">{t("conex\xF5es de terceiros da sua Conta Google")}</a>{t(", os")} <a href="https://www.dropbox.com/account/connected_apps">{t("aplicativos conectados do Dropbox")}</a> {t("ou os")} <a href="https://microsoft.com/consent">{t("aplicativos com acesso à sua conta Microsoft")}</a>{t(". Em contas de trabalho ou escola, use o portal")} <a href="https://myapps.microsoft.com">{t("Meus Aplicativos")}</a>.</p><p>{t("C\xF3pias baixadas, vers\xF5es preservadas e arquivos locais de estado podem permanecer no computador ap\xF3s a desconex\xE3o. Sua remo\xE7\xE3o deve ser feita por voc\xEA, considerando os dados que deseja manter. O site n\xE3o mant\xE9m um cadastro de visitantes.")}</p></PolicySection>
    <PolicySection title={<>{t("6. Relatos, contato e atualiza\xE7\xF5es")}</>}><p>{t("Issues e coment\xE1rios no reposit\xF3rio s\xE3o p\xFAblicos. N\xE3o publique tokens, senhas, documentos pessoais ou registros sem remover informa\xE7\xF5es sens\xEDveis. O conte\xFAdo que voc\xEA compartilhar no GitHub estar\xE1 sujeito \xE0s regras e \xE0 reten\xE7\xE3o desse servi\xE7o.")}</p><p>{t("Para d\xFAvidas gerais sobre esta pol\xEDtica, entre em contato com o mantenedor")} <a href="https://github.com/rafatosta">{t("rafatosta pelo GitHub")}</a>{t(". N\xE3o envie dados pessoais em uma issue p\xFAblica; use esse canal apenas para solicitar uma forma adequada de contato quando necess\xE1rio.")}</p><p>{t("Esta pol\xEDtica ser\xE1 atualizada quando as pr\xE1ticas do aplicativo ou os servi\xE7os utilizados mudarem. A data da vers\xE3o vigente aparece no in\xEDcio desta p\xE1gina.")}</p></PolicySection>
  </div></>;
}
function Terms() {
  const { t } = useI18n();
  return <><PageHeading eyebrow={t("Termos de Serviço · Atualizados em 28 de dezembro de 2026")} title={t("Condições de uso do DriveSync.")}>{t("Estes termos descrevem as condições de utilização do DriveSync, um projeto independente e de código aberto desenvolvido e mantido por Rafael Tosta Santos.")}</PageHeading><div className="policy">
    <PolicySection title={<>{t("1. Sobre o aplicativo")}</>}><p>{t("O DriveSync é um aplicativo de sincronização de arquivos na nuvem para Linux. Atualmente suporta Google Drive, Dropbox e OneDrive, com sincronização bidirecional, somente download ou somente upload. Não é um serviço de backup.")}</p></PolicySection>
    <PolicySection title={<>{t("2. Uso e autorização")}</>}><p>{t("Ao utilizar o DriveSync, você concorda em respeitar estes termos e as regras aplicáveis ao seu uso dos serviços de armazenamento conectados. A conexão das contas é voluntária e utiliza OAuth no navegador. Você pode desconectar uma conta no aplicativo e revogar a autorização nas configurações da sua conta do Google, do Dropbox ou da Microsoft.")}</p></PolicySection>
    <p>{t("O acesso ao Google Drive requer credenciais OAuth pessoais e acesso à API. Você é responsável pelo projeto Google, suas credenciais e eventuais limites de uso. Extensões opcionais têm instruções e licenças nos respectivos repositórios.")}</p>
    <PolicySection title={<>{t("3. Arquivos, sincronização e backups")}</>}><p>{t("A sincronização pode criar, atualizar, mover, renomear ou preservar arquivos nos locais configurados. Exclusões recuperáveis podem ser propagadas conforme as configurações e verificações de segurança. Falhas, interrupções e conflitos podem afetar seus dados. Mantenha backups independentes e utilize arquivos que possa recuperar durante os testes.")}</p></PolicySection>
    <PolicySection title={<>{t("4. Privacidade e serviços externos")}</>}><p>{t("O funcionamento depende dos serviços e APIs do Google, do Dropbox e da Microsoft, conforme as contas conectadas. O tratamento dos dados, as permissões solicitadas, a retenção local e a revogação de acesso são explicados na")} <a href={`${base}privacidade/`}>{t("Política de Privacidade")}</a>{t(". O DriveSync é independente e não possui afiliação, patrocínio ou endosso do Google, do Dropbox ou da Microsoft.")}</p></PolicySection>
    <PolicySection title={<>{t("5. Software livre e direitos autorais")}</>}><p>{t("Copyright (C) 2026 Rafael Tosta Santos. O DriveSync é distribuído sob a GNU General Public License, versão 3.0 apenas (GPL-3.0-only). O uso, a modificação e a redistribuição do código obedecem ao texto integral da licença disponível no")} <a href={`${repo}/blob/main/LICENSE`}>{t("repositório do projeto")}</a>.</p></PolicySection>
    <PolicySection title={<>{t("6. Disponibilidade e limitações")}</>}><p>{t("O aplicativo é oferecido sem promessa de disponibilidade contínua, funcionamento sem erros ou compatibilidade com todas as contas e ambientes Linux. Na extensão permitida pela legislação aplicável, o software é fornecido sem garantias adicionais. Nada nestes termos afasta direitos ou responsabilidades que não possam ser excluídos por lei.")}</p></PolicySection>
    <PolicySection title={<>{t("7. Atualizações dos termos")}</>}><p>{t("Os termos poderão ser revisados para refletir alterações no aplicativo ou em suas condições de distribuição. A versão vigente será publicada nesta página com a data de atualização.")}</p></PolicySection>
    <PolicySection title={<>{t("8. Contato")}</>}><p>{t("Para dúvidas sobre estes termos, entre em contato com o mantenedor pelo")} <a href="https://github.com/rafatosta">{t("perfil do GitHub")}</a>{t(". Não publique dados pessoais ou credenciais em issues públicas.")}</p></PolicySection>
  </div></>;
}
export default function App() {
  const {
    t
  } = useI18n();
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('drivesync-theme');
      return saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('drivesync-theme', dark ? 'dark' : 'light');
    } catch {/* Theme remains usable when storage is unavailable. */}
  }, [dark]);
  const navigationItems = [{id:'features',label:'Funcionalidades',path:'#funcionalidades'}, ...pages.filter(item=>['getting-started','integrations','development','donations','download'].includes(item.id)).sort((a,b)=>['getting-started','integrations','development','donations','download'].indexOf(a.id)-['getting-started','integrations','development','donations','download'].indexOf(b.id))];
  const navigation = <>{navigationItems.map(item => <a key={item.id} aria-current={page.id === item.id ? 'page' : undefined} href={`${base}${item.path}`}>{t(item.id === "donations" ? "Apoie o projeto" : item.label)}</a>)}</>;
  return <><a className="skip-link" href="#conteudo">{t("Pular para o conte\xFAdo")}</a><div className="mx-auto w-full max-w-[1280px] px-4 sm:px-7 lg:px-12"><header className="site-header sticky top-0 z-40 bg-background"><a className="brand" href={base}><img src={`${base}icon.svg`} width="36" height="36" alt="" /><span>{t("DriveSync")}</span></a><nav className="desktop-nav" aria-label={t("Principal")}>{navigation}</nav><div className="header-actions"><LanguageSwitcher /><Button variant="ghost" size="icon" aria-label={t(dark ? 'Usar tema claro' : 'Usar tema escuro')} onClick={() => setDark(!dark)}>{dark ? <Sun /> : <Moon />}</Button><MobileNavigation items={navigationItems} activeId={page.id} /></div></header><main id="conteudo" className="min-w-0 wrap-anywhere">{page.id === 'download' ? <Downloads /> : page.id === 'getting-started' ? <GettingStarted /> : page.id === 'integrations' ? <Integrations /> : page.id === 'development' ? <Development /> : page.id === 'references' ? <References /> : page.id === 'donations' ? <Donations /> : page.id === 'privacy' ? <Privacy /> : page.id === 'terms' ? <Terms /> : <Application />}</main><footer className="site-footer"><div><a className="footer-brand" href={base}>{t("DriveSync")}</a><p>{t("Sincronização de arquivos na nuvem para Linux.")}<br />{t("Projeto independente, sem afiliação com Google, Dropbox ou Microsoft.")}</p></div><nav className="footer-groups" aria-label={t("Rodap\xE9")}><div><h3>{t("Produto")}</h3><a href={`${base}download/`}>{t("Download")}</a><a href={`${base}integracoes/`}>{t("Integrações")}</a></div><div><h3>{t("Documentação")}</h3><a href={`${base}primeiros-passos/`}>{t("Primeiros passos")}</a><a href={`${base}#faq`}>FAQ</a><a href={`${base}referencias/`}>{t("Referências")}</a></div><div><h3>{t("Informações legais")}</h3><a href={`${base}privacidade/`}>{t("Privacidade")}</a><a href={`${base}termos/`}>{t("Termos de Serviço")}</a></div><div><h3>{t("Comunidade")}</h3><a href={`${base}desenvolvimento/`}>{t("Desenvolvedores")}</a><a href={`${base}doacoes/`}>{t("Doa\xE7\xF5es")}</a><a href={repo}><Github size={15} /> {t("GitHub")}</a><a href={organization}>{t("Organização no GitHub")}</a><a href={`${repo}/issues`}>{t("Relatar um problema")}</a></div><OtherAppsFooterGroup /></nav><span className="footer-note">{t("Em desenvolvimento. Com espa\xE7o para voc\xEA.")}</span></footer></div></>;
}
