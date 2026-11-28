<script>
  import { dlg, finish } from '../dialog.svelte.js';
  import { t } from '../store.svelte.js';
  let inp = $state();
  $effect(() => { if (dlg.open && inp) queueMicrotask(() => { inp.focus(); inp.select(); }); });
  function key(e) { if (e.key === 'Escape') finish(false); else if (e.key === 'Enter' && dlg.input !== null) { e.preventDefault(); finish(true); } }
</script>

{#if dlg.open}
  <div class="dlg-back" role="dialog" aria-modal="true" tabindex="-1" onkeydown={key}>
    <div class="dlg-box">
      <div class="dlg-title">{dlg.title || (dlg.input !== null ? t('إدخال') : t('تأكيد'))}</div>
      {#if dlg.message}<div class="dlg-msg">{dlg.message}</div>{/if}
      {#if dlg.input !== null}
        <input class="dlg-input" bind:this={inp} bind:value={dlg.value} autocomplete="off" autocapitalize="off" spellcheck="false" />
      {/if}
      <div class="dlg-acts">
        <button class="btn ghost" onclick={() => finish(false)}>{t('إلغاء')}</button>
        <button class="btn {dlg.danger ? 'danger' : ''}" style={dlg.danger ? 'background:var(--danger)' : ''} onclick={() => finish(true)}>{t('موافق')}</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .dlg-back { position: fixed; inset: 0; z-index: 2000; display: flex; padding: 16px; background: rgba(6, 9, 15, .88); backdrop-filter: blur(4px); }
  :global([data-theme="light"]) .dlg-back { background: rgba(15, 23, 42, .45); }
  .dlg-box { background: var(--panel); border: 1px solid var(--border-strong); border-radius: 14px; width: 100%; max-width: 400px; margin: auto; padding: 20px; }
  .dlg-title { font-size: 15px; font-weight: 600; margin-bottom: 10px; }
  .dlg-msg { font-size: 13px; color: var(--muted); margin-bottom: 14px; line-height: 1.55; white-space: pre-line; }
  .dlg-input { width: 100%; padding: 10px 12px; border-radius: 9px; border: 1px solid var(--border); background: var(--input, transparent); color: var(--text); font-size: 13.5px; outline: none; margin-bottom: 14px; direction: ltr; box-sizing: border-box; }
  .dlg-input:focus { border-color: var(--primary); }
  .dlg-acts { display: flex; justify-content: flex-end; gap: 8px; }
</style>
