/**
 * Interacciones del portafolio. Se ejecuta en cada `astro:page-load`
 * (carga inicial y cambio de idioma con ClientRouter).
 */

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let controller: AbortController | null = null;

export function init() {
  controller?.abort();
  controller = new AbortController();
  const signal = controller.signal;

  setupLanguageSwitch(signal);
  setupMenu(signal);
  setupScrollSpy(signal);
  setupCounters(signal);
  setupTilt(signal);
  setupTabs();
  setupContactForm();
}

// Al cambiar de idioma no se vuelve a mostrar el preloader.
document.addEventListener('astro:before-swap', (e) => {
  (e as unknown as { newDocument: Document }).newDocument.documentElement.classList.add('seen');
  document.body.style.overflow = '';
});

/* ---------------- Idioma ---------------- */
function setupLanguageSwitch(signal: AbortSignal) {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener(
      'click',
      () => {
        const lang = a.dataset.langSwitch!;
        try { localStorage.setItem('lang', lang); } catch { /* modo privado */ }
        // Conserva la sección en la que estaba el usuario
        const url = new URL(a.href);
        url.hash = location.hash;
        a.href = url.href;
      },
      { signal },
    );
  });
}

/* ---------------- Menú móvil ---------------- */
function setupMenu(signal: AbortSignal) {
  const drawer = document.getElementById('drawer');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!drawer || !openBtn) return;
  const closeBtn = drawer.querySelector<HTMLButtonElement>('[data-menu-close]')!;

  const open = () => {
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.setAttribute('data-open', 'true');
      requestAnimationFrame(() => closeBtn.focus());
    });
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = (focusBack = true) => {
    drawer.setAttribute('data-open', 'false');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    window.setTimeout(() => { if (drawer.dataset.open === 'false') drawer.hidden = true; }, 300);
    if (focusBack) openBtn.focus();
  };

  openBtn.addEventListener('click', open, { signal });
  closeBtn.addEventListener('click', () => close(), { signal });
  drawer.querySelectorAll('[data-menu-link]').forEach((l) => l.addEventListener('click', () => close(false), { signal }));
  document.addEventListener(
    'keydown',
    (e) => {
      if (drawer.dataset.open !== 'true') return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') {
        // Mantiene el foco dentro del menú
        const items = drawer.querySelectorAll<HTMLElement>('a, button');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    },
    { signal },
  );
  window.matchMedia('(min-width: 961px)').addEventListener('change', (m) => { if (m.matches) close(false); }, { signal });
}

/* ---------------- Sección activa en el navbar ---------------- */
function setupScrollSpy(signal: AbortSignal) {
  const links = new Map<string, HTMLElement>();
  document.querySelectorAll<HTMLElement>('[data-spy]').forEach((l) => links.set(l.dataset.spy!, l));
  const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
  if (!sections.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.removeAttribute('aria-current'));
        links.get(entry.target.id)?.setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
  signal.addEventListener('abort', () => io.disconnect());
}

/* ---------------- Contadores ---------------- */
function setupCounters(signal: AbortSignal) {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (!els.length || reduceMotion()) return;

  const firstVisit = !document.documentElement.classList.contains('seen');
  const delay = firstVisit ? 2900 : 600;
  els.forEach((el) => (el.textContent = '0'));

  let raf = 0;
  const timer = window.setTimeout(() => {
    const start = performance.now();
    const dur = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      els.forEach((el) => {
        el.textContent = p >= 1 ? el.dataset.final! : String(Math.round(Number(el.dataset.count) * eased));
      });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }, delay);

  signal.addEventListener('abort', () => {
    clearTimeout(timer);
    cancelAnimationFrame(raf);
  });
}

/* ---------------- Inclinación 3D de los proyectos ---------------- */
function setupTilt(signal: AbortSignal) {
  if (reduceMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((zone) => {
    const target = zone.querySelector<HTMLElement>('[data-tilt-target]');
    if (!target) return;
    let frame = 0;
    zone.addEventListener(
      'pointermove',
      (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = zone.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          target.style.transitionDuration = '.12s';
          target.style.transform = `perspective(1000px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg)`;
        });
      },
      { signal },
    );
    zone.addEventListener(
      'pointerleave',
      () => {
        cancelAnimationFrame(frame);
        target.style.transitionDuration = '.6s';
        target.style.transform = '';
      },
      { signal },
    );
  });
}

/* ---------------- Pestañas de habilidades ---------------- */
function setupTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const select = (tab: HTMLButtonElement, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls')!);
        if (!panel) return;
        panel.hidden = !on;
        if (on) {
          panel.classList.remove('is-entering');
          void panel.offsetWidth; // reinicia la animación de entrada
          panel.classList.add('is-entering');
        }
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        if (e.key in keys) {
          e.preventDefault();
          select(tabs[(i + keys[e.key] + tabs.length) % tabs.length], true);
        } else if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
        else if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
  });
}

/* ---------------- Formulario de contacto ---------------- */
type Messages = Record<string, string>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setupContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact]');
  if (!form) return;
  const msg: Messages = JSON.parse(form.dataset.messages || '{}');
  const key = form.dataset.key || '';
  const loadedAt = Date.now();
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = form.querySelector<HTMLElement>('[data-label]')!;
  const counter = form.querySelector<HTMLElement>('[data-count]')!;
  const message = form.querySelector<HTMLTextAreaElement>('#f-message')!;
  const errorText = form.querySelector<HTMLElement>('[data-error-text]')!;
  const tplNotConfigured = form.querySelector<HTMLTemplateElement>('[data-not-configured]')!;
  const tplErrorDefault = form.querySelector<HTMLTemplateElement>('[data-error-default]')!;
  const touched = new Set<string>();

  const rules: Record<string, (v: string) => string> = {
    name: (v) => (!v ? msg.nameRequired : v.length < 2 ? msg.nameShort : ''),
    email: (v) => (!v ? msg.emailRequired : !EMAIL_RE.test(v) ? msg.emailInvalid : ''),
    topic: (v) => (!v ? msg.subjectRequired : ''),
    message: (v) => (!v ? msg.messageRequired : v.length < 10 ? msg.messageShort : v.length > 1000 ? msg.messageLong : ''),
  };

  const check = (name: string) => {
    const field = form.querySelector<HTMLElement>(`[data-field="${name}"]`)!;
    const input = field.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea')!;
    const error = rules[name](input.value.trim());
    field.dataset.invalid = String(Boolean(error));
    input.setAttribute('aria-invalid', String(Boolean(error)));
    field.querySelector<HTMLElement>('.field__error')!.textContent = error;
    return !error;
  };

  Object.keys(rules).forEach((name) => {
    const input = form.querySelector<HTMLInputElement>(`[name="${name}"]`)!;
    input.addEventListener('blur', () => { if (input.value.trim()) touched.add(name); if (touched.has(name)) check(name); });
    input.addEventListener('input', () => { if (touched.has(name)) check(name); });
  });

  const updateCount = () => {
    const n = message.value.length;
    counter.textContent = msg.counter.replace('{n}', String(n));
    counter.dataset.over = String(n > 1000);
  };
  message.addEventListener('input', updateCount);

  const setState = (state: 'idle' | 'sending' | 'success' | 'error') => {
    form.dataset.state = state;
    button.disabled = state === 'sending';
    label.textContent = state === 'sending' ? msg.sending : msg.send;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    Object.keys(rules).forEach((n) => touched.add(n));
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) {
      form.querySelector<HTMLElement>('[data-invalid="true"] input, [data-invalid="true"] textarea')?.focus();
      return;
    }

    const data = new FormData(form);
    // Anti-spam: campo trampa marcado o envío demasiado rápido (bots)
    if (data.get('botcheck')) { setState('success'); return; }
    if (Date.now() - loadedAt < 2500) {
      errorText.textContent = msg.tooFast;
      setState('error');
      return;
    }
    if (!key) {
      errorText.textContent = tplNotConfigured.content.textContent ?? '';
      setState('error');
      return;
    }

    data.set('subject', `${msg.subjectPrefix}: ${String(data.get('topic') ?? '').trim()}`);
    setState('sending');
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error('send-failed');
      form.reset();
      updateCount();
      touched.clear();
      setState('success');
    } catch {
      errorText.textContent = tplErrorDefault.content.textContent ?? '';
      setState('error');
    }
  });
}
