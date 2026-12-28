import { useI18n } from '@/i18n/useI18n';
import { useEffect, useLayoutEffect, useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Screenshot } from '@/components/screenshot';
const captures = [
{ title: "Contas sincronizadas", description: "Contas sincronizadas", wide: "01-dashboard-synchronized.png" },
{ title: "Sincronização em andamento", description: "Sincronização em andamento", wide: "02-dashboard-syncing.png" },
{ title: "Detalhes da conta", description: "Detalhes da conta", wide: "03-account-details.png" },
{ title: "Histórico de operações", description: "Histórico de operações", wide: "04-operation-history.png" },
{ title: "Conflitos para revisar", description: "Conflitos para revisar", wide: "05-conflict-list.png" },
{ title: "Resolver um conflito", description: "Resolver um conflito", wide: "06-conflict-resolution.png" },
{ title: "Nomes duplicados", description: "Nomes duplicados", wide: "07-duplicate-names.png" },
{ title: "Diagnóstico", description: "Diagnóstico", wide: "08-diagnostics.png" },
{ title: "Confirmar exclusões", description: "Confirmar exclusões", wide: "09-deletion-confirmation.png" }
];

const reducedMotion = '(prefers-reduced-motion: reduce)';
const wrap = (index: number) => (index + captures.length) % captures.length;

export function ScreenshotGallery() {
  const { t, locale } = useI18n();
  const [index, setIndex] = useState(0);
  const [requested, setRequested] = useState(0);
  const [slidingTo, setSlidingTo] = useState<number | null>(null);
  const [paused, setPaused] = useState(() => window.matchMedia(reducedMotion).matches);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const track = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const restoreFocus = useRef(false);

  // Keep both slides together until the transition ends, even on rapid clicks.
  const next = slidingTo ?? requested;
  const direction = wrap(next - index) <= captures.length / 2 ? 1 : -1;
  const move = (delta: number) => setRequested(i => wrap(i + delta));

  useEffect(() => {
    if (window.location.hash === '#galeria') document.getElementById('galeria')?.scrollIntoView();
    const change = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', change);
    return () => document.removeEventListener('visibilitychange', change);
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || !visible || requested !== index || slidingTo !== null) return;
    const timer = window.setTimeout(() => setRequested(wrap(index + 1)), 6000);
    return () => window.clearTimeout(timer);
  }, [index, requested, slidingTo, paused, hovered, focused, visible]);

  useLayoutEffect(() => {
    const row = track.current;
    if (!row) return;
    if (restoreFocus.current) {
      row.querySelector('button')?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
    if (slidingTo === null) return;
    const finish = () => {
      restoreFocus.current = row.contains(document.activeElement);
      setIndex(slidingTo);
      setSlidingTo(null);
    };
    if (window.matchMedia(reducedMotion).matches) {
      finish();
      return;
    }
    const animation = row.animate(
      [{ transform: 'translateX(0)' }, { transform: `translateX(${-direction * 100}%)` }],
      { duration: 460, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }
    );
    animation.onfinish = finish;
    return () => animation.cancel();
  }, [slidingTo, direction]);

  return (
    <section
      className="border-b border-border px-0 pt-3 pb-8 sm:pt-5 sm:pb-12"
      id="galeria"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
      aria-label={t("Conheça as telas")}
      onKeyDown={e => {
        if (!e.currentTarget.contains(e.target as Node)) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          move(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div
        className="mx-auto w-full max-w-[760px] touch-pan-y rounded-xl bg-muted p-2 sm:w-[85%] sm:p-4 lg:w-[75%]"
        onTouchStart={e => {
          if (!e.currentTarget.contains(e.target as Node)) return;
          start.current = e.touches.length === 1 ? e.touches[0].clientX : null;
          swiped.current = false;
        }}
        onTouchCancel={() => { start.current = null; }}
        onTouchEnd={e => {
          if (start.current === null) return;
          const delta = e.changedTouches[0].clientX - start.current;
          start.current = null;
          if (Math.abs(delta) > 50) {
            swiped.current = true;
            move(delta < 0 ? 1 : -1);
          }
        }}
        onClickCapture={e => {
          if (!e.currentTarget.contains(e.target as Node)) return;
          if (swiped.current || next !== index) {
            e.preventDefault();
            e.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        <div className="-m-1.5 overflow-clip">
          <div className="grid grid-cols-1" ref={track}>
            {(next === index ? [index] : [index, next]).map(i => (
              <div
                key={locale + captures[i].wide}
                className="col-start-1 row-start-1 min-w-0 p-1.5"
                style={i === index ? undefined : slidingTo === null
                  ? { visibility: 'hidden' }
                  : { transform: `translateX(${direction * 100}%)` }}
                inert={i !== index}
                onLoadCapture={i === index ? undefined : () => setSlidingTo(i)}
                onErrorCapture={i === index ? undefined : () => setRequested(index)}
              >
                <Screenshot src={captures[i].wide} title={t(captures[i].title)} description={t(captures[i].description)} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-1 sm:gap-3">
        <Button size="icon" variant="outline" aria-label={t("Captura anterior")} onClick={() => move(-1)}><ArrowLeft /></Button>
        <div className="flex flex-wrap justify-center">
          {captures.map((item, i) => (
            <button type="button" key={item.title} aria-label={t(item.title)} className="grid h-10 w-6 place-items-center sm:w-8" aria-pressed={i === requested} onClick={() => setRequested(i)}>
              <span className={i === requested ? "size-3 rounded-full bg-primary" : "size-2 rounded-full bg-muted-foreground"} />
            </button>
          ))}
        </div>
        <Button size="icon" variant="outline" aria-label={t("Próxima captura")} onClick={() => move(1)}><ArrowRight /></Button>
      </div>
      <div className="mt-2 flex items-center justify-center gap-2">
        <Button size="icon-sm" variant="ghost" aria-label={t(paused ? "Reproduzir carrossel" : "Pausar carrossel")} onClick={() => setPaused(p => !p)}>
          {paused ? <Play /> : <Pause />}
        </Button>
        <p className="text-center text-[13px] text-muted-foreground" aria-live={paused ? "polite" : "off"}>{t(captures[index].title)} · {index + 1} {t("de")} {captures.length}</p>
      </div>
    </section>
  );
}
