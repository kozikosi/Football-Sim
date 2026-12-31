<!-- 67 Cakepanz · S15 — THE CINEMATIC (D1 welcome · D2 draft recap), w89's own vocabulary.
     Ported from the live w89: the overlay is .zpb-fin-welcome (w89 :2065-2072 — three stacked lines, a 1.1 s
     opacity fade, a 2.6 s rise) and the timeline is zpbWelcomeCine's (w89 :12507-12534), verbatim:
       WELCOME in at 100 ms · TO THE at 1500 · DRAFT at 1850 · the first two fade out together at 4450 ·
       DRAFT rises slowly to the centre at 5150 · DRAFT begins to fade at 7450 — and `done` fires THE INSTANT
       DRAFT begins to fade, never behind the cinematic (the CPU kickoff in w89; here the board's arrival) ·
       the overlay leaves at 9350.
     A tap anywhere skips (fast fade, immediate done). Reduced motion fires done at once, with every line
     present in the DOM — information never drops. The recap (D2) is w89's own slogan sentences in the same
     vocabulary, paced per P-155 (the first two faster; "Can you go 20-0?" holds twice as long, centred).
     The data-cinematic attribute is the contract the side-by-side and the batteries read (PLAN #12). -->
<script lang="ts">
  export type CineKind = 'welcome' | 'recap';
  let { kind, ondone }: { kind: CineKind; ondone: () => void } = $props();

  const LINES: Record<CineKind, string[]> = {
    welcome: ['WELCOME', 'TO THE', 'DRAFT'],
    recap: ['Play the season.', 'Coach your team to the Super Bowl.', 'Can you go 20-0?'],
  };
  // [ms, step] — the same beats for both kinds; the recap holds its last line longer (P-155)
  const BEATS: Record<CineKind, [number, number][]> = {
    welcome: [[100, 0], [1500, 1], [1850, 2], [4450, 3], [5150, 4], [7450, 5], [9350, 6]],
    recap: [[100, 0], [1500, 1], [2100, 2], [4900, 3], [5600, 4], [8600, 5], [10600, 6]],
  };
  let shown = $state<number[]>([]);        // indexes of lines currently faded in
  let out = $state(false);                 // the first two lines fade out together
  let centred = $state(false);             // the last line rises slowly to the centre
  let fading = $state(false);              // the overlay is leaving
  let gone = $state(false);
  let fired = false;
  let ov: HTMLDivElement | undefined = $state();
  let timers: ReturnType<typeof setTimeout>[] = [];
  let restoreFocus: Element | null = null;
  $effect(() => {   // take focus on arrival (so a keyboard user can skip with one key), hand it back on leave
    restoreFocus = typeof document !== 'undefined' ? document.activeElement : null;
    queueMicrotask(() => ov?.focus({ preventScroll: true }));
    return () => { if (restoreFocus instanceof HTMLElement) restoreFocus.focus({ preventScroll: true }); };
  });
  const lines = LINES[kind];
  const last = lines.length - 1;
  const reduced = (): boolean => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fire() { if (!fired) { fired = true; ondone(); } }
  function beginFade(fast: boolean) {
    if (fading) return;
    fading = true;
    fire();   // done fires the instant the last line begins to fade — never behind the cinematic
    if (fast) { gone = true; }
  }
  function skip() { shown = lines.map((_, i) => i); beginFade(true); }

  $effect(() => {
    if (reduced()) { shown = lines.map((_, i) => i); fire(); gone = true; return; }
    for (const [ms, step] of BEATS[kind]) {
      timers.push(setTimeout(() => {
        if (step <= 2) shown = [...shown, step];
        else if (step === 3) out = true;
        else if (step === 4) centred = true;
        else if (step === 5) beginFade(false);
        else gone = true;
      }, ms));
    }
    return () => { for (const t of timers) clearTimeout(t); timers = []; };
  });
</script>

<!-- Keys skip ONLY while focus is inside the overlay (it takes focus on arrival and hands it back on
     leave). A window-level handler swallowed a keyboard user's first Enter on the Draft button — the L17
     keyboard law caught it; the overlay must never eat a key meant for the page beneath it. -->
<svelte:window onpointerdown={skip} onkeydown={(e) => { if (ov && ov.contains(document.activeElement) && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); skip(); } }} />

{#if !gone}
  <div class="cp-fin cp-fin-welcome" class:cp-wt-out={out} class:cp-fin-fadebg={fading} data-cinematic={kind} data-cine-step={shown.length} role="status" aria-live="polite" tabindex="-1" bind:this={ov}>
    {#each lines as t, i (t)}
      <p class:cp-fin-in={shown.includes(i)} class:cp-draft-center={i === last && centred} class:cp-draft-fade={i === last && fading}>{t}</p>
    {/each}
    <button class="cp-fin-skip" onclick={skip}>Skip intro</button>
  </div>
{/if}

<style>
  /* w89 .zpb-fin: a full-screen dark stage in BOTH modes (the cinematic is its own light), the lines dead centre */
  /* CLICK-THROUGH: the overlay never blocks the page beneath it. A tap lands on the board (the user can
     play at once) and the window-level pointerdown above skips the intro — w89's "a tap anywhere skips",
     kept, without a 9 s wall in front of the Draft buttons. Only the Skip control takes the pointer itself. */
  .cp-fin { position: fixed; inset: 0; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none;
    background: radial-gradient(ellipse at 50% 45%, #2a1a12 0%, #100904 70%); color: #f2e4c8; transition: opacity 1.7s ease; }
  .cp-fin-fadebg { opacity: 0; }
  .cp-fin:focus { outline: none; }
  .cp-fin p { position: absolute; left: 0; right: 0; margin: 0; text-align: center;
    font-family: var(--font-display); font-weight: 900; letter-spacing: .22em; text-transform: uppercase;
    font-size: clamp(1.4rem, 4vw, 2.4rem); opacity: 0; transform: translateY(0);
    transition: opacity 1.1s ease, transform 2.6s cubic-bezier(.22, .61, .36, 1); }
  .cp-fin p.cp-fin-in { opacity: 1; }
  .cp-fin p:nth-child(1) { transform: translateY(-2em); }
  .cp-fin p:nth-child(3) { transform: translateY(2em); }
  .cp-fin.cp-wt-out p:nth-child(1), .cp-fin.cp-wt-out p:nth-child(2) { opacity: 0; transition-duration: 1.5s, 2.6s; }
  .cp-fin p.cp-draft-center { transform: translateY(0); }
  .cp-fin p.cp-draft-fade { opacity: 0; transition-duration: 1.7s, 2.6s; }
  /* the recap's sentences read as sentences — no uppercase transform, the body face, the 20-0? in the shimmer */
  .cp-fin[data-cinematic='recap'] p { text-transform: none; letter-spacing: .04em; font-family: var(--font-body); font-weight: 600; }
  .cp-fin[data-cinematic='recap'] p:last-of-type { font-family: var(--font-display); font-weight: 800; letter-spacing: .14em; text-transform: uppercase;
    background: linear-gradient(90deg, var(--gold3), var(--goldm) 30%, var(--gold2) 50%, var(--goldm) 70%, var(--gold3)); background-size: 220% 100%;
    -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; animation: cpshine 5.5s linear infinite; }
  .cp-fin-skip { pointer-events: auto; position: absolute; right: 18px; bottom: 18px; padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(217, 169, 76, .5);
    background: rgba(16, 9, 4, .55); color: #f2e4c8; font: inherit; font-size: .8rem; letter-spacing: .1em; cursor: pointer; }
  .cp-fin-skip:focus-visible { outline: 2px solid var(--gold2); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { .cp-fin, .cp-fin p { transition: none !important; } .cp-fin[data-cinematic='recap'] p:last-of-type { animation: none; } }
</style>
