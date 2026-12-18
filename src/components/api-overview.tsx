import { useI18n } from '@/i18n/useI18n';
import { ArrowUpRight } from 'lucide-react';
import { CardGrid } from '@/components/page-layout';
export function ApiOverview() {
 const {t}=useI18n();
 return <section className="section" id="api">
 <h2>{t("API pública D-Bus")}</h2><p>{t("A comunicação ocorre no barramento de sessão do usuário, sem servidor HTTP ou acesso ao banco de dados interno.")}</p>
 <h3 className="mt-6">{t("Interfaces disponíveis")}</h3>
 <CardGrid columns={2}><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Indicator1</code></h3><p>{t("Indicadores e cards traduzidos, prontos para exibição.")}</p></article><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Desktop1</code></h3><p>{t("Estado global e por conta, somente leitura.")}</p></article><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Files1</code></h3><p>{t("Pastas sincronizadas, estados de arquivos e ações de navegação.")}</p></article><article className="rounded-xl border border-border bg-popover p-4"><h3><code>Engine1</code></h3><p>{t("Gerenciamento de contas, sincronização, conflitos e exclusões recuperáveis.")}</p></article></CardGrid>
 <h3 className="mt-6">{t("Contrato da API")}</h3><p>{t("Em vez de URLs HTTP, cada chamada D-Bus identifica um serviço, um caminho de objeto, uma interface e um método ou propriedade.")}</p>
 <article className="my-4 rounded-xl border border-border bg-popover p-4 sm:p-6">
 <h3><code>ListAccounts</code></h3>
 <dl className="my-4 grid gap-2 text-sm sm:grid-cols-[auto_minmax(0,1fr)]"><dt className="font-semibold">{t("Serviço")}</dt><dd className="min-w-0 wrap-anywhere"><code>com.rtosta.DriveSync</code></dd><dt className="font-semibold">{t("Caminho do objeto")}</dt><dd className="min-w-0 wrap-anywhere"><code>/com/rtosta/DriveSync/Engine</code></dd><dt className="font-semibold">{t("Interface")}</dt><dd className="min-w-0 wrap-anywhere"><code>com.rtosta.DriveSync.Engine1</code></dd><dt className="font-semibold">{t("Método")}</dt><dd className="min-w-0 wrap-anywhere"><code>ListAccounts</code></dd></dl>
 <div className="grid gap-4 sm:grid-cols-2"><div><h4>{t("Argumentos (JSON)")}</h4><pre className="my-2 overflow-x-auto rounded-lg border border-border bg-muted p-3 text-sm"><code>{"[{\"provider\": null}]"}</code></pre></div><div><h4>{t("Retorno (JSON decodificado)")}</h4><pre className="my-2 overflow-x-auto rounded-lg border border-border bg-muted p-3 text-sm"><code>{"{\n  \"Ok\": {\n    \"accounts\": []\n  }\n}"}</code></pre></div></div>
 <p>{t("Exemplo de sucesso sem contas cadastradas. No transporte D-Bus, argumentos e retorno são strings (s).")}</p>
 <h4 className="mt-4">{t("Testar no terminal")}</h4><pre className="my-2 overflow-x-auto rounded-lg border border-border bg-muted p-3 text-sm"><code>{"gdbus call --session \\\n  --dest com.rtosta.DriveSync \\\n  --object-path /com/rtosta/DriveSync/Engine \\\n  --method com.rtosta.DriveSync.Engine1.ListAccounts \\\n  '[{\"provider\": null}]'"}</code></pre>
 </article><p>{t("As interfaces de estado usam tipos nativos D-Bus, não JSON: Presentation e Snapshot retornam a{sv}; GetSyncRoots retorna (t, as).")}</p>
 <h3 className="mt-6">{t("Atualizações por eventos")}</h3><p>{t("Leia o estado inicial e acompanhe PropertiesChanged, FileStatesChanged ou ViewChanged, conforme a interface. Observe NameOwnerChanged para limpar o estado quando o serviço encerrar. Não faça consultas periódicas desnecessárias.")}</p>
 <h3 className="mt-6">{t("Limites e segurança")}</h3><p>{t("As interfaces de estado respeitam a preferência de compartilhamento de detalhes. Engine1 tem controle amplo e não é filtrada por essa preferência. O barramento de sessão não autentica individualmente os clientes.")}</p><p>{t("A API não fornece senhas, tokens OAuth ou segredos de cliente, nem permite exclusões permanentes. Configurações feitas apenas pela API de sincronização não persistem após o encerramento do serviço.")}</p><p>{t("Clientes Flatpak precisam de permissão talk-name para os nomes D-Bus utilizados. As interfaces de estado não iniciam o serviço.")}</p>
 <a className="text-link" href="https://github.com/drivesync-org/drivesync/blob/main/docs/DBUS_API.md">{t("Consultar documentação da API")} <ArrowUpRight size={16}/></a>
 </section>;
}
