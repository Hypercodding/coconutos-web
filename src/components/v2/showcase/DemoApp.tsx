'use client';

import { cn } from '@/lib/cn';
import dynamic from 'next/dynamic';
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { track } from '@/lib/analytics/track';
import { Link } from '@/i18n/navigation';
import { SmartLink } from '@/components/ui/SmartLink';
import { links } from '@/lib/site';
import {
  MODULES,
  TOUR,
  URLS,
  morning,
  pending,
  reducer,
  tourEnd,
  tourState,
  type Action,
  type ModuleId,
} from './demo';
import { DemoProvider, fmt, type DemoCtx, type DialogSpec, type ShowcaseT } from './ctx';
import { DemoDialog } from './Dialogs';
import Today from './Today';
import { Ico, N } from './ui';

/* Today ships with the page (it is the first view and the no-JS fallback); the rest load on demand. */
const load = {
  sales: () => import('./Sales'),
  projects: () => import('./Projects'),
  finance: () => import('./Finance'),
  support: () => import('./Support'),
  portal: () => import('./Portal'),
};
const Skel = () => <div className="sc-skel" aria-hidden="true" />;
const VIEWS: Record<ModuleId, React.ComponentType> = {
  today: Today,
  sales: dynamic(load.sales, { loading: Skel }),
  projects: dynamic(load.projects, { loading: Skel }),
  finance: dynamic(load.finance, { loading: Skel }),
  support: dynamic(load.support, { loading: Skel }),
  portal: dynamic(load.portal, { loading: Skel }),
};

/** Tour timing (ms): the step's action plays, then the tour moves on. */
const ACT_AT = 1700;
const STEP_MS = 6800;

type Tour = { mode: 'idle' | 'run' | 'done'; i: number; playing: boolean; paused: boolean };

export function DemoApp({ t, locale }: { t: ShowcaseT; locale: string }) {
  const [s, dispatch] = useReducer(reducer, undefined, morning);
  const [mod, setMod] = useState<ModuleId>('today');
  const [focus, setFocus] = useState<string | undefined>();
  const [dialog, setDialog] = useState<DialogSpec | null>(null);
  const [toast, setToast] = useState<{ msg: string; k: number } | null>(null);
  const [live, setLive] = useState('');
  const [tour, setTour] = useState<Tour>({ mode: 'idle', i: 0, playing: false, paused: false });
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const interacted = useRef(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const tabId = (m: ModuleId) => `${uid}-tab-${m}`;
  const panelId = `${uid}-panel`;

  const say = useCallback((msg: string, announce = true) => {
    setToast({ msg, k: Date.now() });
    if (announce) setLive(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 3400);
    return () => clearTimeout(id);
  }, [toast]);

  // Counts the section once it is mostly on screen; tracks visibility so the tour only plays in view.
  useEffect(() => {
    const frame = root?.querySelector('.sc-frame');
    if (!frame) return;
    let seen = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        const on =
          e.isIntersecting && (e.intersectionRatio >= 0.2 || e.intersectionRect.height >= 260);
        setVisible(on);
        if (on && !seen) {
          seen = true;
          track('showcase_view', { language: locale });
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.5] },
    );
    io.observe(frame);
    return () => io.disconnect();
  }, [root, locale]);

  // Warm the other modules once the page is idle, so a tab opens without a wait.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    const run = () => Object.values(load).forEach((l) => void l());
    const id = w.requestIdleCallback ? w.requestIdleCallback(run) : window.setTimeout(run, 2500);
    return () => {
      if (!w.requestIdleCallback) clearTimeout(id);
    };
  }, []);

  const go = useCallback(
    (m: ModuleId, f?: string) => {
      setMod(m);
      setFocus(f);
      track('demo_module_select', { module: m, language: locale });
    },
    [locale],
  );

  const act = useCallback(
    (a: Action, said?: string) => {
      interacted.current = true;
      dispatch(a);
      if (said) say(said);
      track('demo_action', { action: a.type, language: locale });
    },
    [locale, say],
  );

  /* ---------- Guided tour ---------- */

  const step = TOUR[tour.i]!;
  const target = tour.mode === 'run' ? step.target : null;

  const goStep = useCallback(
    (i: number, playing: boolean) => {
      const st = TOUR[i]!;
      dispatch({ type: 'load', state: tourState(i) });
      setMod(st.module);
      setFocus(st.focus);
      setDialog(null);
      setTour({ mode: 'run', i, playing, paused: false });
      setLive(`${fmt(t.tour.stepOf, { n: i + 1, total: TOUR.length })}: ${t.tour.steps[i]?.[0]}`);
      track('demo_tour_step', { step: i + 1, language: locale });
    },
    [t, locale],
  );

  const start = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    interacted.current = true;
    track('demo_tour_start', { language: locale });
    goStep(0, !reduced);
    // If the product is mostly below the fold (phones), bring the tour and frame up once, on this tap.
    const f = root?.querySelector('.sc-frame')?.getBoundingClientRect();
    if (f && f.top > window.innerHeight * 0.55)
      root
        ?.querySelector('.sc-tour')
        ?.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
  };

  const finish = useCallback(() => {
    dispatch({ type: 'load', state: tourEnd() });
    setTour((x) => ({ ...x, mode: 'done', playing: false }));
    setLive(t.tour.doneTitle);
    track('demo_tour_complete', { language: locale });
  }, [t, locale]);

  const next = () => (tour.i >= TOUR.length - 1 ? finish() : goStep(tour.i + 1, tour.playing));
  const prev = () => tour.i > 0 && goStep(tour.i - 1, tour.playing);
  const exit = () => {
    setTour((x) => ({ ...x, mode: 'idle', playing: false }));
    setLive('');
  };

  // Autoplay: plays the step's human action, then moves on. Stops while out of view or paused.
  useEffect(() => {
    if (tour.mode !== 'run' || !tour.playing || !visible) return;
    const i = tour.i;
    const a = setTimeout(() => {
      dispatch(TOUR[i]!.act);
      const msgs = [
        t.sales.takeOk,
        t.sales.quoteSentOk,
        t.today.tasks.countersignOk,
        t.projects.doneOk,
        t.finance.sendOk,
        t.finance.paidOk,
        t.support.sentOk,
      ];
      say(msgs[i] ?? '', false);
    }, ACT_AT);
    // The last step waits for the visitor: the closing card appears on their tap, never by itself.
    const b = setTimeout(
      () =>
        i >= TOUR.length - 1 ? setTour((x) => ({ ...x, playing: false })) : goStep(i + 1, true),
      STEP_MS,
    );
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [tour.mode, tour.i, tour.playing, visible, goStep, say, t]);

  // Any click or key inside the product pauses the tour, so the visitor is never fought for control.
  const pauseOnUse = () => {
    interacted.current = true;
    if (tour.mode === 'run' && tour.playing)
      setTour((x) => ({ ...x, playing: false, paused: true }));
  };

  const reset = () => {
    dispatch({ type: 'reset' });
    setMod('today');
    setFocus(undefined);
    setDialog(null);
    setTour({ mode: 'idle', i: 0, playing: false, paused: false });
    say(t.resetDone);
    track('demo_action', { action: 'reset', language: locale });
  };

  /* ---------- Tabs: arrow keys in both directions, Home and End. ---------- */

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = MODULES.indexOf(mod);
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const map: Record<string, number> = {
      ArrowDown: 1,
      ArrowUp: -1,
      ArrowRight: rtl ? -1 : 1,
      ArrowLeft: rtl ? 1 : -1,
    };
    let n = -1;
    if (e.key in map) n = (i + map[e.key]! + MODULES.length) % MODULES.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = MODULES.length - 1;
    if (n < 0) return;
    e.preventDefault();
    const m = MODULES[n]!;
    go(m);
    tabsRef.current?.querySelector<HTMLElement>(`#${CSS.escape(tabId(m))}`)?.focus();
  };

  const ctx: DemoCtx = useMemo(
    () => ({ s, t, locale, act, focus, setFocus, go, open: setDialog, target }),
    [s, t, locale, act, focus, go, target],
  );

  const View = VIEWS[mod];
  const counts: Partial<Record<ModuleId, number>> = {
    today: pending(s),
    support: Object.values(s.tickets).filter((x) => x === 'open').length,
  };
  const cta = (which: string) => () =>
    track('cta_click', {
      location: 'showcase',
      cta: which,
      interacted: interacted.current,
      language: locale,
    });

  return (
    <DemoProvider value={ctx}>
      <div className="sc-demo" ref={setRoot} data-mode={tour.mode} data-nosnippet="">
        <TourBar
          t={t}
          tour={tour}
          onStart={start}
          onNext={next}
          onPrev={prev}
          onJump={(i) => goStep(i, tour.playing)}
          onToggle={() => setTour((x) => ({ ...x, playing: !x.playing, paused: false }))}
          onExit={exit}
          cta={cta}
        />

        <div className="sc-body">
          <div className="sc-frame" onPointerDownCapture={pauseOnUse} onKeyDownCapture={pauseOnUse}>
            <div className="sc-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="sc-url" dir="ltr">
                {URLS[mod]}
              </span>
            </div>
            <div className="sc-app">
              <nav className="sc-side" aria-label={t.nav.aria}>
                <div className="sc-ws" aria-hidden="true">
                  <span className="sc-tile">CS</span>
                  <span>
                    <b>{t.ws}</b>
                    <small>{t.you}</small>
                  </span>
                </div>
                <div
                  className="sc-tabs"
                  role="tablist"
                  aria-label={t.nav.aria}
                  aria-orientation="vertical"
                  ref={tabsRef}
                >
                  {MODULES.map((m) => (
                    <button
                      key={m}
                      id={tabId(m)}
                      type="button"
                      role="tab"
                      className={cn('sc-tab', m === 'portal' && 'portal')}
                      aria-selected={mod === m}
                      aria-controls={panelId}
                      tabIndex={mod === m ? 0 : -1}
                      onClick={() => go(m)}
                      onKeyDown={onTabKey}
                    >
                      <Ico n={m} />
                      <span>{t.nav[m]}</span>
                      {counts[m] ? (
                        <span className="sc-count">
                          <N>{counts[m]}</N>
                        </span>
                      ) : null}
                    </button>
                  ))}
                </div>
                <p className="sc-pnote">{t.nav.portalNote}</p>
              </nav>
              <div
                className={cn('sc-main', mod === 'portal' && 'is-portal')}
                id={panelId}
                role="tabpanel"
                aria-labelledby={tabId(mod)}
                tabIndex={-1}
              >
                <View />
              </div>
            </div>
            <div className={cn('sc-toast', toast && 'on')} aria-hidden="true" key={toast?.k}>
              {toast ? (
                <>
                  <Ico n="check" />
                  {toast.msg}
                </>
              ) : null}
            </div>
          </div>

          <div className="sc-foot">
            <p className="sc-label">{t.label}</p>
            <button type="button" className="sc-reset" onClick={reset}>
              <Ico n="reset" />
              {t.reset}
            </button>
          </div>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {live}
        </p>
        <DemoDialog spec={dialog} onClose={() => setDialog(null)} container={root} />
      </div>
    </DemoProvider>
  );
}

function TourBar({
  t,
  tour,
  onStart,
  onNext,
  onPrev,
  onJump,
  onToggle,
  onExit,
  cta,
}: {
  t: ShowcaseT;
  tour: Tour;
  onStart: () => void;
  onNext: () => void;
  onPrev: () => void;
  onJump: (i: number) => void;
  onToggle: () => void;
  onExit: () => void;
  cta: (which: string) => () => void;
}) {
  const tt = t.tour;

  if (tour.mode === 'done') {
    return (
      <div className="sc-tour done">
        <div className="sc-tour-x">
          <p className="sc-tour-k">{tt.title}</p>
          <h3>{tt.doneTitle}</h3>
          <p>{tt.doneText}</p>
        </div>
        <div className="sc-tour-a">
          <SmartLink className="btn lead" href={links.signUp} onClick={cta('beta')}>
            {t.after.beta}
          </SmartLink>
          <Link className="btn sc-ghostbtn" href="/contact" onClick={cta('demo')}>
            {t.after.demo}
          </Link>
          <button type="button" className="sc-tb" onClick={onStart}>
            <Ico n="reset" />
            {tt.restart}
          </button>
          <button type="button" className="sc-tb" onClick={onExit}>
            {tt.explore}
          </button>
        </div>
      </div>
    );
  }

  if (tour.mode === 'idle') {
    return (
      <div className="sc-tour idle">
        <div className="sc-tour-x">
          <h3>{tt.title}</h3>
          <p>{tt.intro}</p>
        </div>
        <div className="sc-tour-a">
          <button type="button" className="btn lead" onClick={onStart}>
            <Ico n="play" />
            {tt.start}
          </button>
        </div>
      </div>
    );
  }

  const [title, text] = tt.steps[tour.i] ?? [];
  return (
    <div className="sc-tour run" role="group" aria-label={tt.title}>
      <ol className="sc-steps">
        {tt.steps.map(([h], i) => (
          <li key={h}>
            <button
              type="button"
              className={i < tour.i ? 'past' : i === tour.i ? 'now' : ''}
              aria-current={i === tour.i ? 'step' : undefined}
              aria-label={`${fmt(tt.stepOf, { n: i + 1, total: TOUR.length })}: ${h}`}
              onClick={() => onJump(i)}
            >
              <span>{h}</span>
              {i === tour.i && tour.playing ? (
                <i key={`${tour.i}-p`} style={{ ['--ms' as string]: `${STEP_MS}ms` }} />
              ) : null}
            </button>
          </li>
        ))}
      </ol>
      <div className="sc-tour-x">
        <p className="sc-tour-k">{fmt(tt.stepOf, { n: tour.i + 1, total: TOUR.length })}</p>
        <h3>{title}</h3>
        <p>{text}</p>
        {tour.paused ? <p className="sc-paused">{tt.paused}</p> : null}
      </div>
      <div className="sc-tour-a ctl">
        <button type="button" className="sc-tb" onClick={onPrev} disabled={tour.i === 0}>
          <Ico n="prev" className="flip" />
          {tt.prev}
        </button>
        <button type="button" className="sc-tb" onClick={onToggle}>
          <Ico n={tour.playing ? 'pause' : 'play'} />
          {tour.playing ? tt.pause : tt.resume}
        </button>
        <button
          type="button"
          className={cn('sc-tb pri', tour.i === TOUR.length - 1 && !tour.playing && 'nudge')}
          onClick={onNext}
        >
          {tt.next}
          <Ico n="next" className="flip" />
        </button>
        <button type="button" className="sc-tb" onClick={onExit}>
          <Ico n="close" />
          {tt.exit}
        </button>
      </div>
    </div>
  );
}
