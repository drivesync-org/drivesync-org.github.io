import { useI18n } from '@/i18n/useI18n';
import { ArrowUpRight } from 'lucide-react';
import { CardGrid } from '@/components/page-layout';
export function ApiOverview() {
 const {t}=useI18n();
 return <section className="section" id="api">
 <h2>{t("API pública D-Bus")}</h2><p>{t("A comunicação ocorre no barramento de sessão do usuário, sem servidor HTTP ou acesso ao banco de dados interno.")}</p>
 <h3 className="mt-6">{t("Interfaces disponíveis")}</h3>
 <CardGrid columns={2}><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Indicator1</code></h3><p>{t("Indicadores e cards traduzidos, prontos para exibição.")}</p></article><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Desktop1</code></h3><p>{t("Estado global e por conta, somente leitura.")}</p></article><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Files1</code></h3><p>{t("Pastas sincronizadas, estados de arquivos e ações de navegação.")}</p></article><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Engine1</code></h3><p>{t("Gerenciamento de contas, sincronização, conflitos e exclusões recuperáveis.")}</p></article></CardGrid>
 <h3>{t("Exemplo: consultar os indicadores")}</h3><p>{t("Com o DriveSync em execução, consulte a propriedade Presentation para obter os cards e o ícone global.")}</p>
 <pre className="my-3 overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm leading-relaxed"><code>{"gdbus call --session \\\n  --dest com.rtosta.DriveSync.Desktop \\\n  --object-path /com/rtosta/DriveSync/Desktop \\\n  --method org.freedesktop.DBus.Properties.Get \\\n  com.rtosta.DriveSync.Indicator1 Presentation"}</code></pre>
 <h3 className="mt-6">{t("Exemplo: listar contas")}</h3><p>{t("Engine1 recebe argumentos JSON e retorna JSON dentro de uma resposta D-Bus. Esta chamada pode iniciar o serviço.")}</p>
 <pre className="my-3 overflow-x-auto rounded-xl border border-border bg-muted p-4 text-sm leading-relaxed"><code>{"gdbus call --session \\\n  --dest com.rtosta.DriveSync \\\n  --object-path /com/rtosta/DriveSync/Engine \\\n  --method com.rtosta.DriveSync.Engine1.ListAccounts \\\n  '[{\"provider\": null}]'"}</code></pre>
 <h3 className="mt-6">{t("Atualizações por eventos")}</h3><p>{t("Leia o estado inicial e acompanhe PropertiesChanged, FileStatesChanged ou ViewChanged, conforme a interface. Observe NameOwnerChanged para limpar o estado quando o serviço encerrar. Não faça consultas periódicas desnecessárias.")}</p>
 <h3 className="mt-6">{t("Limites e segurança")}</h3><p>{t("As interfaces de estado respeitam a preferência de compartilhamento de detalhes. Engine1 tem controle amplo e não é filtrada por essa preferência. O barramento de sessão não autentica individualmente os clientes.")}</p><p>{t("A API não fornece senhas, tokens OAuth ou segredos de cliente, nem permite exclusões permanentes. Configurações feitas apenas pela API de sincronização não persistem após o encerramento do serviço.")}</p><p>{t("Clientes Flatpak precisam de permissão talk-name para os nomes D-Bus utilizados. As interfaces de estado não iniciam o serviço.")}</p>
 <a className="text-link" href="https://github.com/drivesync-org/drivesync/blob/main/docs/DBUS_API.md">{t("Consultar documentação da API")} <ArrowUpRight size={16}/></a>
 </section>;
}
