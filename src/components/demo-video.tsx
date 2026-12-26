import { useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/useI18n';

/** Short silent recording. It plays by itself unless the visitor asked for reduced motion. */
export function DemoVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const { t, locale } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const [autoPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);
  const folder = `${import.meta.env.BASE_URL}screenshots/${locale === 'pt-BR' ? 'pt_BR' : 'en_US'}/`;
  const toggle = () => { if (playing) video.current?.pause(); else void video.current?.play(); };
  return <div className="relative">
    <video ref={video} key={folder} className="block h-auto w-full rounded-[9px]" src={folder + src} poster={folder + poster} width={1400} height={500} aria-label={title} autoPlay={autoPlay} loop muted playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <Button className="absolute right-2 bottom-2" size="icon-sm" variant="secondary" aria-label={t(playing ? "Pausar demonstração" : "Reproduzir demonstração")} onClick={toggle}>{playing ? <Pause /> : <Play />}</Button>
  </div>;
}
