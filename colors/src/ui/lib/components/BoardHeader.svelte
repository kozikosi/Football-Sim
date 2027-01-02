<!-- The header: the draft state — round, pick, team on the clock. -->
<script lang="ts">
  import type { BoardHeaderVM } from '../port/seam.ts';
  let { header, onsimend, busy = false }: { header: BoardHeaderVM; onsimend?: () => void; busy?: boolean } = $props();
</script>

<div class="cp-hd">
  <span class="cp-team">{header.teamName}</span>
  <span class="cp-round">{header.roundLabel} · Pick {header.pickInRound}</span>
  {#if onsimend}<button class="cp-simend" onclick={onsimend} disabled={busy} data-testid="sim-to-end">Sim to End</button>{/if}
</div>

<style>
  .cp-hd { display: flex; gap: 16px; align-items: baseline; flex-wrap: wrap; }
  .cp-team { font-size: 1.15rem; font-weight: 800; letter-spacing: 0.06em; color: #e8c87e; }
  .cp-round { color: #f5e9dd; font-weight: 700; }
  .cp-simend { margin-left: auto; border: 1px solid var(--gold3); background: transparent; color: #e8c87e; border-radius: 999px; padding: 7px 16px; cursor: pointer; font-family: inherit; }
  .cp-simend:disabled { opacity: 0.4; cursor: default; }
</style>
