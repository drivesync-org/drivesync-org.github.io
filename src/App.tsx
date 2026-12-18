import { useI18n } from '@/i18n/useI18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Code2, Download, Heart, Menu, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Screenshot } from '@/components/screenshot';
import { ScreenshotGallery } from '@/components/screenshot-gallery';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
function Github({ size = 24 }: { size?: number }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>;
}
const base = import.meta.env.BASE_URL;
const repo = 'https://github.com/drivesync-org/drivesync';
const organization = 'https://github.com/drivesync-org';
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
  label: 'Desenvolvimento',
  path: 'desenvolvimento/'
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
function PageHeading({
  eyebrow,
  title,
  children
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return <div className="page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{children}</p></div>;
}
function Application() {
  const {
    t
  } = useI18n();
  return <>
    <section className="hero"><div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> {t("Linux")}</p><h1>{t("Seus arquivos na nuvem,")}<br /><span>{t("no seu Linux.")}</span></h1><p className="lede">{t("Sincronize arquivos entre a nuvem e seu computador Linux, com múltiplas contas e controle sobre o armazenamento local.")}</p><div className="hero-actions"><Button nativeButton={false} size="lg" render={<a href={`${base}download/`} />}>{t("Download")} <Download /></Button><a className="text-link" href={`${base}primeiros-passos/`}>{t("Primeiros passos")} <ArrowUpRight size={16} /></a><RepositoryLink /></div><p className="hero-footnote">{t("Um cliente independente, com c\xF3digo aberto.")} <a className="gallery-jump" href="#galeria">{t("Explorar as telas \u2193")}</a></p></div><div className="hero-aside"><img src={`${base}icon.svg`} alt="" width="128" height="128" /><p>{t("Feito para Linux.")}<br />{t("Com aten\xE7\xE3o ao seu desktop.")}</p><span>{t("GTK4 / Libadwaita")}</span></div></section>
    <div className="hero-image"><div className="image-heading"><span>{t("DriveSync em uso")}</span><span>{t("Capturas ilustrativas / dados fictícios")}</span></div><Screenshot src="01-dashboard-synchronized.png" title={t("Painel do DriveSync com m\xFAltiplas contas")} description={t("Contas e pastas em um s\xF3 lugar. Captura com contas fict\xEDcias e estados demonstrativos.")} /></div>
    <section className="section" id="provedores"><div className="section-heading"><h2>{t("Provedores de armazenamento")}</h2><p>{t("Serviços de armazenamento compatíveis com o DriveSync.")}</p></div><div className="provider-grid">{['Google Drive'].map(provider => <article className="download-card" key={provider}><img className="brand-icon" src={`${base}icons/google-drive.svg`} alt="" width="48" height="48" /><h3>{provider}</h3><span className="provider-status">{t("Suportado")}</span></article>)}<article className="download-card upcoming-card"><img className="brand-icon" src={`${base}icons/onedrive.svg`} alt="" width="48" height="48"/><h3>Microsoft OneDrive</h3><span className="provider-status upcoming">{t("Próxima integração")}</span><p>{t("Aberto à colaboração da comunidade")}</p><a className="text-link" href={`${repo}/issues`}>{t("Colaborar no GitHub")} <ArrowUpRight size={16}/></a></article></div></section><section id="funcionalidades" className="section feature-section"><div className="section-heading"><p className="eyebrow">{t("O aplicativo")}</p><h2>{t("Menos dist\xE2ncia entre")}<br />{t("a nuvem e seus arquivos.")}</h2></div><div className="feature-list">{[['Mais de uma conta', 'Conecte contas com configurações independentes. Escolha uma pasta remota e uma pasta local para cada conta.'], ["Modos de sincronização", "Escolha sincronização bidirecional, somente download ou somente upload."], ["Arquivos sob demanda", "Economize espaço mantendo arquivos somente no Drive e baixando-os quando precisar. Abra documentos Google Workspace no navegador."], ["Conflitos e exclusões", "Revise conflitos e confirme exclusões recuperáveis conforme as configurações e verificações de segurança."], ['Atividade à vista', 'Acompanhe o progresso e o histórico. Pause ou retome uma sincronização e escolha entre verificações periódicas ou manuais.'], ["Sincronização em segundo plano", "Mantenha seus arquivos sincronizados mesmo com a janela fechada."], ["Detecção automática de alterações", "Pastas com acesso direto permitem detectar alterações locais imediatamente."], ["Controle de desempenho", "Configure intervalos de verificação, operações simultâneas e limites de transferência."], ["Rede e energia", "Configure pausas automáticas em conexões limitadas, na bateria ou no modo de economia de energia."]].map(([title, text]) => <article key={title}><Check size={18} /><div><h3>{t(title)}</h3><p>{t(text)}</p></div></article>)}</div></section>
    
    <section className="section" id="primeiros-passos"><h2>{t("Primeiros passos")}</h2><div className="setup-grid">{[["Instalação","Baixe o pacote Flatpak para Linux x86_64 na página de download. Confira o checksum e siga o guia de instalação. Abra o DriveSync pelo menu de aplicativos."],["Conecte sua conta","Configure suas credenciais OAuth pessoais e autorize o acesso."],["Escolha as pastas","Selecione as pastas local e remota e a direção da sincronização."],["Inicie a sincronização","Acompanhe o progresso no painel do aplicativo."]].map(([title,description],i)=><article className="download-card" key={title}><span className="step-number">{i+1}</span><h3>{t(title)}</h3><p>{t(description)}</p></article>)}</div><Button nativeButton={false} render={<a href={base+"primeiros-passos/"} />}>{t("Ver guia completo")} <ArrowRight size={16}/></Button></section><ScreenshotGallery />
    <IntegrationCards />
    <section id="disponibilidade" className="section availability"><p className="eyebrow">{t("Antes de come\xE7ar")}</p><div className="availability-grid"><h2>{t("Antes de sincronizar.")}<br />{t("Vale conhecer os limites.")}</h2><div><p>{t("O DriveSync oferece sincronização bidirecional de arquivos compatíveis e resolução assistida de conflitos. Operações de exclusão e recuperação dependem das permissões, das configurações e das verificações de segurança.")}</p><p>{t("Cada conta requer credenciais OAuth pessoais. Consulte a página de download para encontrar os pacotes disponíveis. Contas institucionais podem ter restrições adicionais.")}</p><p><strong>{t("Teste com arquivos que voc\xEA possa recriar. O DriveSync n\xE3o \xE9 um servi\xE7o de backup.")}</strong></p><a className="text-link" href={`${base}desenvolvimento/`}>{t("Ver o estado do desenvolvimento")} <ArrowRight size={16} /></a></div></div></section>
    <section className="section closing" id="apoio"><div><p className="eyebrow">{t("Projeto independente")}</p><h2>{t("Apoie o projeto")}</h2><p>{t("Um relato bem descrito, um teste cuidadoso ou uma contribui\xE7\xE3o ajudam o projeto a avan\xE7ar.")}</p></div><div className="closing-links"><a href="https://ko-fi.com/rafaeltosta">Ko-fi <Heart size={20}/></a><a href={`${base}desenvolvimento/`}>{t("Contribuir com o projeto")} <Code2 size={20} /></a><a href={`${base}doacoes/`}>{t("Apoiar com uma doa\xE7\xE3o")} <Heart size={20} /></a></div></section>
    <FAQ /><section className="section final-cta"><h2>{t("Pronto para começar?")}</h2><Button nativeButton={false} size="lg" render={<a href={base+"download/"} />}>{t("Download")} <Download /></Button><a className="text-link" href={base+"primeiros-passos/"}>{t("Primeiros passos")} <ArrowRight size={16}/></a></section>
  </>;
}
function IntegrationCards() { const {t}=useI18n(); return <section className="section" id="integracoes"><div className="section-heading"><h2>{t("Integrações com o desktop")}</h2><p>{t("As extensões são opcionais e complementam o aplicativo principal.")}</p></div><div className="download-grid"><article className="download-card"><img className="brand-icon gnome-icon" src={`${base}icons/gnome.svg`} alt="" width="48" height="48" /><span className="eyebrow">{t("Ambientes desktop")}</span><h3>{t("Extensão GNOME Shell")}</h3><p>{t("Acompanhe o estado global e de cada conta nas configurações rápidas do GNOME.")}</p></article><article className="download-card"><img className="brand-icon" src={`${base}icons/nautilus.svg`} alt="" width="48" height="48" /><span className="eyebrow">{t("Gerenciadores de arquivos")}</span><h3>Nautilus</h3><p>{t("Visualize estados de sincronização e disponibilidade dos arquivos e acesse o DriveSync pelo Nautilus.")}</p></article><article className="download-card upcoming-card"><img className="brand-icon" src={`${base}icons/dolphin.svg`} alt="" width="48" height="48"/><h3>Dolphin</h3><span className="provider-status upcoming">{t("Em planejamento")}</span><p>{t("Aberto à colaboração da comunidade")}</p><a className="text-link" href={`${organization}/dolphin`}>{t("Colaborar no GitHub")} <ArrowUpRight size={16}/></a></article></div><a className="text-link" href={`${base}download/#desktop-integrations-title`}>{t("Conhecer as integrações")} <ArrowRight size={16} /></a><div className="integration-api"><Code2 size={28} aria-hidden="true"/><div><h3>{t("Desenvolva sua própria integração")}</h3><p>{t("Aplicativos de terceiros podem integrar-se ao DriveSync por meio de suas APIs D-Bus, respeitando as permissões e os recursos disponibilizados pelo aplicativo.")}</p><a className="text-link" href={`${repo}/blob/main/docs/DBUS_API.md`}>{t("Documentação das APIs D-Bus")} <ArrowUpRight size={16}/></a></div></div></section>; }
function Integrations() { const {t}=useI18n(); return <><PageHeading eyebrow={t("Integrações")} title={t("Integrações com o desktop")}>{t("As extensões são opcionais e complementam o aplicativo principal.")}</PageHeading><IntegrationCards /></>; }
function FAQ() { const {t}=useI18n(); return <section className="section faq" id="faq"><h2>{t("Perguntas frequentes")}</h2><Accordion>{[["Quais serviços de armazenamento são suportados?", "Atualmente, apenas Google Drive. Outros serviços não estão disponíveis e não possuem prazo anunciado."], ['O aplicativo exige GNOME?', 'Não. O DriveSync é um cliente para Linux. GTK4 e Libadwaita orientam a interface; integrações como segundo plano e início de sessão precisam ser validadas nos ambientes de destino.'], ["Onde encontro as versões disponíveis?", "Consulte a página de download e as notas de cada versão no GitHub Releases. Compilações de desenvolvimento também podem estar disponíveis no GitHub Actions."], ["A sincronização bidirecional já está disponível?", "Sim, para arquivos e operações compatíveis. Operações não suportadas ou incertas podem exigir intervenção."], ["Preciso instalar extensões?", "Não. As extensões são opcionais."], ["O DriveSync é gratuito?", "Sim. É software livre sob GPL-3.0-only."], ["Preciso deixar a janela aberta?", "Não. A sincronização funciona em segundo plano."], ["O DriveSync substitui um backup?", "Não. Mantenha backups independentes."]].map(([question, answer]) => <AccordionItem value={question} key={question}><AccordionTrigger>{t(question)}</AccordionTrigger><AccordionContent>{t(answer)}</AccordionContent></AccordionItem>)}</Accordion></section>; }
function Development() {
  const {
    t
  } = useI18n();
  return <><PageHeading eyebrow={t("Desenvolvimento aberto")} title={t("O projeto, por dentro.")}>{t("O DriveSync aproxima os serviços de armazenamento na nuvem do desktop Linux. Atualmente, suporta Google Drive. Acompanhe as funcionalidades, prioridades e o desenvolvimento.")}</PageHeading>
    <section className="section editorial"><h2>{t("O que funciona hoje")}</h2><div><p>{t("O DriveSync permite conectar múltiplas contas, escolher a direção da sincronização, usar arquivos sob demanda e acompanhar operações por conta ou no painel global.")}</p><p>{t("A resolução assistida de conflitos e a propagação recuperável de exclusões exigem validação contínua. Consulte as limitações conhecidas antes de usar dados importantes.")}</p><RepositoryLink>{t("Consultar o estado atual no reposit\xF3rio")}</RepositoryLink></div></section>
    <section className="section"><p className="eyebrow">{t("Prioridades")}</p><h2>{t("Confiabilidade antes de ampliar o escopo.")}</h2><ol className="roadmap"><li><span>{t("01 / Foco atual")}</span><div><h3>{t("Configura\xE7\xE3o e recupera\xE7\xE3o")}</h3><p>{t("Tornar os primeiros passos mais claros, melhorar a recupera\xE7\xE3o de interrup\xE7\xF5es e a apresenta\xE7\xE3o dos conflitos.")}</p></div></li><li><span>{t("02 / Valida\xE7\xE3o")}</span><div><h3>{t("O aplicativo no ambiente real")}</h3><p>{t("Validar login Google, instala\xE7\xE3o, opera\xE7\xE3o em segundo plano e abertura de documentos, considerando as diferen\xE7as entre desktops Linux.")}</p></div></li><li><span>{t("03 / Evolu\xE7\xE3o")}</span><div><h3>{t("Confiabilidade da sincronização")}</h3><p>{t("Aprimorar a recuperação de falhas, as salvaguardas e a integração com o desktop. Novas funções dependem de validação; não há prazo de lançamento definido.")}</p></div></li></ol></section>
    <section className="section editorial"><h2>{t("Como desenvolvemos")}</h2><div><p>{t("A dire\xE7\xE3o do produto, as prioridades e a aceita\xE7\xE3o das entregas s\xE3o conduzidas pelo mantenedor. Agentes de IA participam da pesquisa, discuss\xE3o e implementa\xE7\xE3o do c\xF3digo.")}</p><p>{t("O objetivo \xE9 trabalhar a partir de requisitos, revis\xE3o e testes. C\xF3digo gerado e revis\xF5es automatizadas precisam de verifica\xE7\xE3o: n\xE3o s\xE3o garantia de qualidade nem substituem valida\xE7\xE3o real.")}</p><p>{t("A aplica\xE7\xE3o usa Rust, GTK4 e Libadwaita. Sua interface segue as diretrizes de design do GNOME, com o Linux como plataforma de destino.")}</p></div></section>
    <section className="section"><h2>{t("Tr\xEAs maneiras de participar")}</h2><div className="participation"><article><h3>{t("Relatar um problema")}</h3><p>{t("Conte o que esperava, o que aconteceu e como reproduzir. Remova dados pessoais dos registros.")}</p><a className="text-link" href={`${repo}/issues`}>{t("Abrir uma issue")} <ArrowUpRight size={16} /></a></article><article><h3>{t("Testar os fluxos")}</h3><p>{t("Consulte as instru\xE7\xF5es de desenvolvimento e use contas e arquivos de teste substitu\xEDveis.")}</p><RepositoryLink>{t("Consultar instru\xE7\xF5es")}</RepositoryLink></article><article><h3>{t("Contribuir com c\xF3digo")}</h3><p>{t("Converse sobre o escopo e consulte as orienta\xE7\xF5es do reposit\xF3rio antes de iniciar mudan\xE7as maiores.")}</p><RepositoryLink>{t("Explorar o c\xF3digo")}</RepositoryLink></article></div></section>
    <section className="section editorial"><h2>{t("Para desenvolvedores")}</h2><div><p>{t("A API D-Bus permite desenvolver clientes, widgets e extensões independentes. Indicator1 fornece indicadores prontos; Desktop1 oferece estados de sincronização; Files1 integra gerenciadores de arquivos; Engine1 permite gerenciar o mecanismo de sincronização.")}</p><a className="text-link" href={`${repo}/blob/main/docs/DBUS_API.md`}>{t("Consultar documentação da API")}<ArrowUpRight size={16} /></a></div></section><FAQ /></>;
}
const downloadUrls = {
  gnomeShell: `${organization}/gnome-shell`,
  nautilus: `${organization}/nautilus`,
};

function DownloadAction({ url, label }: { url: string | null; label: string }) {
  const { t } = useI18n();
  return <div className="download-action">{url ? <Button nativeButton={false} render={<a href={url} />}><Download size={16} /> {label}</Button> : <><Button disabled><Download size={16} /> {label}</Button><span className="download-status">{t("Em breve")}</span></>}</div>;
}

type PublishedRelease = { tag_name: string; html_url: string; draft: boolean; assets: { name: string; browser_download_url: string }[] };
function PublishedDownloads() {
  const { t } = useI18n();
  const [releases, setReleases] = useState<PublishedRelease[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/repos/drivesync-org/drivesync/releases?per_page=20', { signal: controller.signal })
      .then(response => { if (!response.ok) throw new Error('Release lookup failed'); return response.json(); })
      .then((data: PublishedRelease[]) => { if (!Array.isArray(data)) throw new Error('Invalid releases'); setReleases(data.filter(release => !release.draft && release.assets.some(asset => /\.flatpak$/i.test(asset.name)))); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);
  return <div aria-live="polite">{failed ? <p>{t("Não foi possível consultar as versões. Use o GitHub Releases.")}</p> : releases === null ? <p>{t("Consultando versões publicadas…")}</p> : releases.length === 0 ? <p>{t("Nenhum pacote Flatpak publicado no momento.")}</p> : releases.map(release => <article key={release.tag_name}><h3>{t("Versão publicada")} · {release.tag_name}</h3>{release.assets.filter(asset => /\.flatpak$/i.test(asset.name)).map(asset => <DownloadAction key={asset.name} url={asset.browser_download_url} label={t("Baixar Flatpak") + ' · ' + asset.name} />)}<a className="text-link" href={release.html_url}>{t("Ver notas da versão")}</a></article>)}</div>;
}
function Downloads() {
  const { t } = useI18n();
  return <>
    <PageHeading eyebrow={t("Download")} title={t("Instale o DriveSync.")}>{t("Escolha o aplicativo para Linux e as integrações opcionais para seu ambiente de trabalho.")}</PageHeading>
    <section className="download-main" aria-labelledby="download-app-title">
      <img src={base + 'icon.svg'} alt="" width="96" height="96" />
      <div><h2 id="download-app-title">DriveSync</h2><p>{t("Aplicativo principal · Linux")}</p><p>{t("Flatpak para Linux x86_64.")}</p><PublishedDownloads /><DownloadAction url={`${repo}/releases`} label={t("Consultar versões no GitHub Releases")} /><p><a className="text-link" href={installer}>{t("Compilações no GitHub Actions (exige conta no GitHub)")}</a></p></div>
    </section>
    <section className="section" aria-labelledby="desktop-integrations-title"><h2 id="desktop-integrations-title">{t("Integrações com o desktop")}</h2><p>{t("As extensões são opcionais e complementam o aplicativo principal.")}</p>
      <div className="download-grid">
        <article className="download-card"><img className="brand-icon gnome-icon" src={`${base}icons/gnome.svg`} alt="" width="48" height="48" /><h3>{t("Extensão GNOME Shell")}</h3><p>{t("Acompanhe o estado global e de cada conta nas configurações rápidas do GNOME.")}</p><DownloadAction url={downloadUrls.gnomeShell} label={t("Ver extensão e instalação")} /></article>
        <article className="download-card"><img className="brand-icon" src={`${base}icons/nautilus.svg`} alt="" width="48" height="48" /><h3>Nautilus</h3><p>{t("Visualize estados de sincronização e disponibilidade dos arquivos e acesse o DriveSync pelo Nautilus.")}</p><DownloadAction url={downloadUrls.nautilus} label={t("Ver extensão e instalação")} /></article>

      </div>
    </section>
    <section className="section editorial"><h2>{t("Instalação")}</h2><div><p>{t("Abra o GitHub Releases e baixe o Flatpak e seu checksum da versão desejada, quando publicada. O download é público e não exige conta no GitHub. Como alternativa, use o GitHub Actions: entre na sua conta, abra uma execução concluída com sucesso em main e baixe o artefato DriveSync-<commit>-x86_64. Extraia o ZIP; os artefatos expiram após 30 dias. Confira o checksum antes de instalar.")}</p><p>{t("Pacotes Flatpak independentes não têm atualização automática. Consulte as notas da versão e mantenha backups independentes.")}</p><p>{t("Requisitos: Linux x86_64 com Flatpak, runtime GNOME 50, Secret Service e XDG Desktop Portal. A pasta local sugerida é ~/DriveSync/<conta>. Outras pastas podem exigir acesso pelo portal ou permissões adicionais.")}</p><a className="text-link" href={`${repo}/blob/main/docs/USER_GUIDE.md`}>{t("Guia de instalação e atualização")} <ArrowUpRight size={16} /></a></div></section>
<section className="section editorial" id="oauth"><h2>{t("Primeiros passos")}</h2><div><p>{t("Após instalar, siga o guia de configuração para conectar sua conta e iniciar a sincronização.")}</p><a className="text-link" href={`${base}primeiros-passos/#oauth`}>{t("Configurar o DriveSync")} <ArrowUpRight size={16} /></a></div></section>

  </>;
}

function GettingStarted() {
 const { t } = useI18n();
 return <><PageHeading eyebrow={t("Primeiros passos")} title={t("Configure o DriveSync.")}>{t("Da instalação à primeira sincronização: configure o DriveSync passo a passo.")}</PageHeading>
 <section className="section editorial" id="instalacao"><h2>1. {t("Instalação")}</h2><div><p>{t("Baixe o pacote Flatpak para Linux x86_64 na página de download. Confira o checksum e siga o guia de instalação. Abra o DriveSync pelo menu de aplicativos.")}</p><a className="text-link" href={`${base}download/`}>{t("Ir para downloads")} <ArrowUpRight size={16} /></a></div></section>
     <section className="section editorial" id="oauth"><h2>2. {t("Autenticação OAuth pessoal")}</h2><div><ol><li>{t("No DriveSync, adicione uma conta, leia o guia e selecione Criar credenciais pessoais.")}</li><li>{t("No Google, use a conta que deseja sincronizar e crie um cliente OAuth Desktop em modo Personal.")}</li><li>{t("Baixe o JSON, importe as credenciais no DriveSync e autorize o acesso no navegador.")}</li><li>{t("Habilite a Google Drive API no mesmo projeto, verifique no DriveSync e escolha as pastas e preferências de sincronização.")}</li><li>{t("Verifique a API antes de avançar. Se a conta institucional bloquear o acesso, consulte o administrador.")}</li></ol><p>{t("Cada conta precisa de suas próprias credenciais; a mesma conta pode reutilizá-las em outro computador. Guarde o JSON em segurança. O DriveSync não inclui um cliente OAuth compartilhado, e o modo Personal não representa certificação pelo Google.")}</p><p><a className="text-link" href={`${repo}/blob/main/docs/GOOGLE_CREDENTIALS.md`}>{t("Guia de credenciais OAuth")} <ArrowUpRight size={16} /></a></p><a className="text-link" href="https://console.cloud.google.com/auth/overview">Google Auth Platform <ArrowUpRight size={16} /></a></div></section>
 <section className="section editorial" id="pastas"><h2>3. {t("Seleção de pastas")}</h2><div><p>{t("Escolha uma pasta remota e uma pasta local para cada conta. A pasta sugerida ~/DriveSync/<conta> permite detecção imediata de alterações locais. Outras pastas usam o portal de documentos e verificações periódicas, salvo quando há acesso direto concedido.")}</p><a className="text-link" href={`${repo}/blob/main/docs/USER_GUIDE.md#local-folder-and-change-detection`}>{t("Saiba mais sobre acesso às pastas")} <ArrowUpRight size={16} /></a></div></section>
 <section className="section editorial" id="sincronizacao"><h2>4. {t("Configuração da sincronização")}</h2><div><p>{t("Escolha sincronização bidirecional, somente download ou somente upload. Ative arquivos sob demanda se quiser economizar espaço. Revise as preferências de exclusão e confirmação antes de iniciar.")}</p><p>{t("Conclua a configuração e acompanhe o painel até que a conta esteja sincronizada. Revise eventuais conflitos e mantenha backups independentes.")}</p><Screenshot src="01-dashboard-synchronized.png" title={t("Contas sincronizadas")} description={t("Exemplo do painel após a sincronização.")} /></div></section>
 <section className="section editorial" id="integracoes"><h2>5. {t("Integração com o desktop")}</h2><div><p>{t("As extensões são opcionais. No GNOME, instale a extensão GNOME Shell para acompanhar as contas e a integração Nautilus para visualizar estados dos arquivos. Ative Compartilhar detalhes de sincronização nas preferências quando necessário.")}</p><a className="text-link" href={`${base}download/#desktop-integrations-title`}>{t("Conhecer as integrações")} <ArrowUpRight size={16} /></a></div></section>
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
    <section className="donation-panel"><Heart size={28} strokeWidth={1.5} /><div><h2>{t("Escolha como apoiar o DriveSync")}</h2><p>{t("As doações são realizadas em plataformas externas. Escolha um dos meios abaixo para contribuir voluntariamente.")}</p><div className="donation-methods">{methods.map(method => <a className="donation-method" key={method.name} href={method.url} target="_blank" rel="noopener noreferrer"><span>{method.name}</span><ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">{t("Abre em uma nova aba")}</span></a>)}</div><p className="donation-note">{t("Ao escolher um meio de doação, você será direcionado ao respectivo serviço, sujeito à política de privacidade dele. O DriveSync não processa pagamentos.")}</p></div></section>
    <section className="section editorial"><h2>{t("O que o apoio viabiliza")}</h2><div><h3>{t("Tempo para desenvolver")}</h3><p>{t("Investigar problemas, corrigir falhas e evoluir o aplicativo.")}</p><h3>{t("Testes e documentação")}</h3><p>{t("Validar fluxos reais, melhorar as instruções e acompanhar a experiência em diferentes desktops Linux.")}</p><h3>{t("Manutenção contínua")}</h3><p>{t("Acompanhar dependências e relatos de problemas ao longo do tempo.")}</p></div></section><section className="section editorial"><h2>{t("Uma contribuição voluntária")}</h2><div><p>{t("Doar não compra funcionalidades, suporte prioritário ou prazos de entrega. O apoio financeiro é opcional e não condiciona o acesso ao código.")}</p><p>{t("Você também pode ajudar com testes, relatos de problemas e contribuições ao código.")} <a className="text-link" href={`${base}desenvolvimento/`}>{t("Conhecer outras formas de apoiar")} <ArrowRight size={16} /></a></p></div></section></>;
}
function Privacy() {
  const {
    t
  } = useI18n();
  return <><PageHeading eyebrow={t("Privacidade · Atualizada em 12 de dezembro de 2026")} title={t("Seus dados e o DriveSync.")}>{t("Esta política descreve o tratamento de informações pelo site e pelo aplicativo DriveSync, projeto independente mantido por rafatosta.")}</PageHeading><div className="policy">
    <section><h2>{t("1. Este site")}</h2><p>{t("O site apresenta o aplicativo, o desenvolvimento e as formas de apoio. Ele n\xE3o solicita login Google, n\xE3o acessa seu Drive e n\xE3o cont\xE9m formul\xE1rios, processamento de pagamentos ou ferramentas de an\xE1lise de audi\xEAncia.")}</p><p>{t("O site não define cookies de rastreamento. As preferências de tema e idioma são salvas no armazenamento local do navegador; você pode removê-las nas configurações do navegador. Fontes, ícones e imagens são servidos junto com o site.")}</p><p>{t("A hospedagem \xE9 feita no GitHub Pages. O GitHub pode tratar dados t\xE9cnicos das requisi\xE7\xF5es, como endere\xE7o IP, conforme sua")} <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">{t("pol\xEDtica de privacidade")}</a>{t(". Links externos levam a servi\xE7os com suas pr\xF3prias pol\xEDticas.")}</p></section>
    <p>{t("O site consulta a API pública do GitHub para listar versões disponíveis. Essa consulta pode compartilhar dados técnicos da requisição, como o endereço IP, com o GitHub.")}</p><section><h2>{t("2. Conex\xE3o com o Google")}</h2><p>{t("A conex\xE3o no aplicativo acontece pelo navegador, usando OAuth. Sua senha Google n\xE3o \xE9 solicitada pelo DriveSync. O aplicativo recebe tokens de autoriza\xE7\xE3o e informa\xE7\xF5es da conta, como identificador, e-mail e nome quando fornecidos pelo Google, para identificar a conta conectada.")}</p><p>{t("A configura\xE7\xE3o atual solicita os escopos")} <code>{t("openid")}</code>, <code>{t("email")}</code>, <code>profile</code> {t("e")} <code>{t("https://www.googleapis.com/auth/drive")}</code>{t(". O \xFAltimo permite acesso amplo ao Google Drive. Escolher uma pasta ou desativar uploads limita o comportamento do aplicativo, mas n\xE3o reduz o alcance da autoriza\xE7\xE3o concedida ao token.")}</p></section>
    <p>{t("As credenciais OAuth e os tokens são armazenados exclusivamente no Secret Service do desktop, sem cópia do JSON importado ou alternativa em texto simples. A autorização ocorre diretamente com o Google.")}</p>
    <section><h2>{t("3. Dados utilizados pelo aplicativo")}</h2><p>{t("Para listar pastas e transferir arquivos, o aplicativo utiliza metadados como nomes, identificadores, tamanhos, tipos, vers\xF5es e estrutura de pastas, al\xE9m do conte\xFAdo dos arquivos envolvidos nas transfer\xEAncias configuradas. Documentos nativos do Google podem ser representados localmente por links.")}</p><p>{t("Tokens s\xE3o armazenados no cofre de credenciais do sistema. Configura\xE7\xF5es de conta, pastas selecionadas e estado de sincroniza\xE7\xE3o s\xE3o mantidos localmente, assim como os arquivos baixados e as vers\xF5es preservadas. Esses dados s\xE3o usados para autentica\xE7\xE3o, execu\xE7\xE3o, acompanhamento e recupera\xE7\xE3o das opera\xE7\xF5es.")}</p></section>
    <section><h2>{t("4. Comunica\xE7\xE3o e compartilhamento")}</h2><p>{t("O aplicativo se comunica com os servi\xE7os de autentica\xE7\xE3o e APIs do Google para executar as fun\xE7\xF5es solicitadas. O projeto n\xE3o opera um servidor intermedi\xE1rio para receber o conte\xFAdo sincronizado e n\xE3o inclui envio autom\xE1tico de arquivos ou registros ao mantenedor.")}</p><p>{t("Os dados acessados por meio das APIs do Google s\xE3o usados para as fun\xE7\xF5es do aplicativo, n\xE3o para publicidade, venda de dados ou treinamento de modelos de IA. O uso de agentes de IA no desenvolvimento do c\xF3digo n\xE3o implica envio dos arquivos dos usu\xE1rios a esses agentes.")}</p></section>
    <p>{t("As interfaces D-Bus de monitoramento compartilham nomes e caminhos somente quando Compartilhar detalhes de sincronização está ativado. A interface Engine1 permite que processos da mesma sessão consultem dados de contas e gerenciem operações independentemente dessa preferência. Nenhuma interface fornece tokens ou segredos OAuth.")}</p>
    <section><h2>{t("5. Desconex\xE3o, reten\xE7\xE3o e remo\xE7\xE3o")}</h2><p>{t("A desconex\xE3o no aplicativo remove as credenciais locais e as configura\xE7\xF5es da conta, sem apagar seus arquivos pessoais. Ela n\xE3o equivale a revogar a autoriza\xE7\xE3o no Google. Para revogar o acesso, visite as")} <a href="https://myaccount.google.com/connections">{t("conex\xF5es de terceiros da sua Conta Google")}</a>.</p><p>{t("C\xF3pias baixadas, vers\xF5es preservadas e arquivos locais de estado podem permanecer no computador ap\xF3s a desconex\xE3o. Sua remo\xE7\xE3o deve ser feita por voc\xEA, considerando os dados que deseja manter. O site n\xE3o mant\xE9m um cadastro de visitantes.")}</p></section>
    <section><h2>{t("6. Relatos, contato e atualiza\xE7\xF5es")}</h2><p>{t("Issues e coment\xE1rios no reposit\xF3rio s\xE3o p\xFAblicos. N\xE3o publique tokens, senhas, documentos pessoais ou registros sem remover informa\xE7\xF5es sens\xEDveis. O conte\xFAdo que voc\xEA compartilhar no GitHub estar\xE1 sujeito \xE0s regras e \xE0 reten\xE7\xE3o desse servi\xE7o.")}</p><p>{t("Para d\xFAvidas gerais sobre esta pol\xEDtica, entre em contato com o mantenedor")} <a href="https://github.com/rafatosta">{t("rafatosta pelo GitHub")}</a>{t(". N\xE3o envie dados pessoais em uma issue p\xFAblica; use esse canal apenas para solicitar uma forma adequada de contato quando necess\xE1rio.")}</p><p>{t("Esta pol\xEDtica ser\xE1 atualizada quando as pr\xE1ticas do aplicativo ou os servi\xE7os utilizados mudarem. A data da vers\xE3o vigente aparece no in\xEDcio desta p\xE1gina.")}</p></section>
  </div></>;
}
function Terms() {
  const { t } = useI18n();
  return <><PageHeading eyebrow={t("Termos de Serviço · Atualizados em 12 de dezembro de 2026")} title={t("Condições de uso do DriveSync.")}>{t("Estes termos descrevem as condições de utilização do DriveSync, um projeto independente e de código aberto desenvolvido e mantido por Rafael Tosta Santos.")}</PageHeading><div className="policy">
    <section><h2>{t("1. Sobre o aplicativo")}</h2><p>{t("O DriveSync é um aplicativo de sincronização de arquivos na nuvem para Linux. Atualmente suporta Google Drive, com sincronização bidirecional, somente download ou somente upload. Não é um serviço de backup.")}</p></section>
    <section><h2>{t("2. Uso e autorização")}</h2><p>{t("Ao utilizar o DriveSync, você concorda em respeitar estes termos e as regras aplicáveis ao seu uso do Google Drive. A conexão à Conta Google é voluntária e utiliza OAuth no navegador. Você pode desconectar sua conta no aplicativo e revogar a autorização nas configurações da Conta Google.")}</p></section>
    <p>{t("O acesso ao Google Drive requer credenciais OAuth pessoais e acesso à API. Você é responsável pelo projeto Google, suas credenciais e eventuais limites de uso. Extensões opcionais têm instruções e licenças nos respectivos repositórios.")}</p>
    <section><h2>{t("3. Arquivos, sincronização e backups")}</h2><p>{t("A sincronização pode criar, atualizar, mover, renomear ou preservar arquivos nos locais configurados. Exclusões recuperáveis podem ser propagadas conforme as configurações e verificações de segurança. Falhas, interrupções e conflitos podem afetar seus dados. Mantenha backups independentes e utilize arquivos que possa recuperar durante os testes.")}</p></section>
    <section><h2>{t("4. Privacidade e serviços externos")}</h2><p>{t("O funcionamento depende dos serviços e APIs do Google. O tratamento dos dados, as permissões solicitadas, a retenção local e a revogação de acesso são explicados na")} <a href={`${base}privacidade/`}>{t("Política de Privacidade")}</a>{t(". O DriveSync é independente e não possui afiliação, patrocínio ou endosso do Google.")}</p></section>
    <section><h2>{t("5. Software livre e direitos autorais")}</h2><p>{t("Copyright (C) 2026 Rafael Tosta Santos. O DriveSync é distribuído sob a GNU General Public License, versão 3.0 apenas (GPL-3.0-only). O uso, a modificação e a redistribuição do código obedecem ao texto integral da licença disponível no")} <a href={`${repo}/blob/main/LICENSE`}>{t("repositório do projeto")}</a>.</p></section>
    <section><h2>{t("6. Disponibilidade e limitações")}</h2><p>{t("O aplicativo é oferecido sem promessa de disponibilidade contínua, funcionamento sem erros ou compatibilidade com todas as contas e ambientes Linux. Na extensão permitida pela legislação aplicável, o software é fornecido sem garantias adicionais. Nada nestes termos afasta direitos ou responsabilidades que não possam ser excluídos por lei.")}</p></section>
    <section><h2>{t("7. Atualizações dos termos")}</h2><p>{t("Os termos poderão ser revisados para refletir alterações no aplicativo ou em suas condições de distribuição. A versão vigente será publicada nesta página com a data de atualização.")}</p></section>
    <section><h2>{t("8. Contato")}</h2><p>{t("Para dúvidas sobre estes termos, entre em contato com o mantenedor pelo")} <a href="https://github.com/rafatosta">{t("perfil do GitHub")}</a>{t(". Não publique dados pessoais ou credenciais em issues públicas.")}</p></section>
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
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('drivesync-theme', dark ? 'dark' : 'light');
    } catch {/* Theme remains usable when storage is unavailable. */}
  }, [dark]);
  const navigation = <>{[{id:'features',label:'Funcionalidades',path:'#funcionalidades'}, ...pages.filter(item=>['getting-started','integrations','donations','download'].includes(item.id)).sort((a,b)=>['getting-started','integrations','donations','download'].indexOf(a.id)-['getting-started','integrations','donations','download'].indexOf(b.id))].map(item => <a key={item.id} aria-current={page.id === item.id ? 'page' : undefined} href={`${base}${item.path}`}>{t(item.id === "donations" ? "Apoie o projeto" : item.label)}</a>)}</>;
  return <><a className="skip-link" href="#conteudo">{t("Pular para o conte\xFAdo")}</a><div className="site-shell"><header className="site-header"><a className="brand" href={base}><img src={`${base}icon.svg`} width="36" height="36" alt="" /><span>{t("DriveSync")}</span></a><nav className="desktop-nav" aria-label={t("Principal")}>{navigation}</nav><div className="header-actions"><LanguageSwitcher /><Button variant="ghost" size="icon" aria-label={t(dark ? 'Usar tema claro' : 'Usar tema escuro')} onClick={() => setDark(!dark)}>{dark ? <Sun /> : <Moon />}</Button><Sheet open={menuOpen} onOpenChange={setMenuOpen}><SheetTrigger className="mobile-menu" render={<Button variant="ghost" size="icon" aria-label={t("Abrir navega\xE7\xE3o")} />}><Menu /></SheetTrigger><SheetContent><SheetTitle>{t("DriveSync")}</SheetTitle><SheetDescription>{t("Sincronização de arquivos na nuvem para Linux.")}</SheetDescription><nav className="mobile-nav" aria-label={t("Navega\xE7\xE3o m\xF3vel")}>{navigation}</nav></SheetContent></Sheet></div></header><main id="conteudo">{page.id === 'download' ? <Downloads /> : page.id === 'getting-started' ? <GettingStarted /> : page.id === 'integrations' ? <Integrations /> : page.id === 'development' ? <Development /> : page.id === 'donations' ? <Donations /> : page.id === 'privacy' ? <Privacy /> : page.id === 'terms' ? <Terms /> : <Application />}</main><footer className="site-footer"><div><a className="footer-brand" href={base}>{t("DriveSync")}</a><p>{t("Sincronização de arquivos na nuvem para Linux.")}<br />{t("Projeto independente, sem afilia\xE7\xE3o com o Google.")}</p></div><nav className="footer-groups" aria-label={t("Rodap\xE9")}><div><h3>{t("Produto")}</h3><a href={`${base}download/`}>{t("Download")}</a><a href={`${base}integracoes/`}>{t("Integrações")}</a></div><div><h3>{t("Documentação")}</h3><a href={`${base}primeiros-passos/`}>{t("Primeiros passos")}</a><a href={`${base}#faq`}>FAQ</a></div><div><h3>{t("Informações legais")}</h3><a href={`${base}privacidade/`}>{t("Privacidade")}</a><a href={`${base}termos/`}>{t("Termos de Serviço")}</a></div><div><h3>{t("Comunidade")}</h3><a href={`${base}desenvolvimento/`}>{t("Desenvolvimento")}</a><a href={`${base}doacoes/`}>{t("Doa\xE7\xF5es")}</a><a href={repo}><Github size={15} /> {t("GitHub")}</a><a href={organization}>{t("Organização no GitHub")}</a><a href={`${repo}/issues`}>{t("Relatar um problema")}</a></div></nav><span className="footer-note">{t("Em desenvolvimento. Com espa\xE7o para voc\xEA.")}</span></footer></div></>;
}
