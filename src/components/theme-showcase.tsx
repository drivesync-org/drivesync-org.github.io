import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/page-layout';
import { useI18n } from '@/i18n/useI18n';

const themes = [
  { id: 'gnome', name: 'GNOME' },
  { id: 'plasma', name: 'KDE Plasma' },
  { id: 'xfce', name: 'Xfce' },
  { id: 'mint', name: 'Linux Mint' },
  { id: 'macos', name: '' },
];

/** The application in each of its themes, in the light or dark colors that the website is using. */
export function ThemeShowcase() {
  const { t, locale } = useI18n();
  const [selected, setSelected] = useState('gnome');
  const name = themes.find(theme => theme.id === selected)?.name || t("Estilo macOS");
  const file = (mode: string) => `${import.meta.env.BASE_URL}screenshots/${locale === 'pt-BR' ? 'pt_BR' : 'en_US'}/theme-${selected}-${mode}.png`;
  const image = "h-auto w-full rounded-xl border border-border";
  const alt = t("DriveSync com o tema {name}", { name });
  return <section className="section" id="temas"><SectionHeading title={t("Com a cara do seu ambiente")} description={t("O DriveSync adota o tema do GNOME, KDE Plasma, Xfce ou Linux Mint, em claro e escuro. Nas preferências, você pode escolher qualquer um deles ou o Estilo macOS.")} />
    <div className="my-6 flex flex-wrap justify-center gap-2">{themes.map(theme => <Button key={theme.id} variant={theme.id === selected ? 'default' : 'outline'} aria-pressed={theme.id === selected} onClick={() => setSelected(theme.id)}>{theme.name || t("Estilo macOS")}</Button>)}</div>
    <div className="mx-auto max-w-[900px]">
      <img className={`${image} dark:hidden`} src={file('light')} alt={alt} width={2080} height={1540} loading="lazy" />
      <img className={`${image} hidden dark:block`} src={file('dark')} alt={alt} width={2080} height={1540} loading="lazy" />
    </div>
  </section>;
}
