<script lang="ts">
  // Csendvadász: a magyar változat módosítása (lásd NOTICE.md)
  /**
   * Everything the teacher can change, in one panel used both before and
   * during a Session.
   *
   * Opening it does not pause the Session: the reason to adjust the goal
   * mid-lesson is that the room is live and you want to watch the meter react
   * to it.
   */

  import { backupReminder } from "#lib/classes/backupReminder.svelte.ts";
  import { classes } from "#lib/classes/classes.svelte.ts";
  import {
    collectedCount,
    parseProgressFile,
    progressFileName,
    type ProgressFile,
  } from "#lib/classes/progressFile.ts";
  import {
    className,
    current,
    t,
    tIn,
    type UiKey,
  } from "#lib/i18n/index.svelte.ts";
  import type { App } from "#lib/app.svelte.ts";
  import {
    ARRIVAL_RATE_PRESETS,
    COUNTER_MODES,
    MAX_ARRIVAL_MINUTES,
    MIN_ARRIVAL_MINUTES,
    WORK_TYPES,
    settings,
    type ArrivalRatePreset,
    type LoudResponse,
    type WorkType,
  } from "#lib/settings/settings.svelte.ts";
  import { today } from "#lib/today.svelte.ts";
  import Calibration from "./Calibration.svelte";
  import HalloweenPreview from "./HalloweenPreview.svelte";
  import LevelMeter from "./LevelMeter.svelte";

  let { app, onclose }: { app: App; onclose: () => void } = $props();

  const ratePresets = Object.entries(ARRIVAL_RATE_PRESETS) as [
    Exclude<ArrivalRatePreset, "custom">,
    (typeof ARRIVAL_RATE_PRESETS)["normal"],
  ][];

  /** Run away first: it is the default. */
  const LOUD_RESPONSES: LoudResponse[] = ["flee", "pause"];

  /** Melyik kártyára kérdeztünk rá a mentés előtt; `null`, ha egyikre sem. */
  let confirmingSave = $state<WorkType | null>(null);

  const workTypeName = (id: WorkType) => t(`goal.${id}.label` as UiKey);

  /** A kártyára mentett értékek: a tanár ezt látja a kártyán. */
  const workTypeSummary = (id: WorkType) =>
    t("workType.summary", {
      goal: settings.workTypes[id].goal,
      minutes: settings.workTypes[id].minutes,
    });

  /** A kártya kiválasztása és a mentés megerősítése. */
  function chooseWorkType(id: WorkType) {
    confirmingSave = null;
    settings.useWorkType(id);
  }

  function saveWorkType() {
    if (!confirmingSave) return;
    settings.saveWorkType(confirmingSave);
    confirmingSave = null;
  }

  let previewOpen = $state(false);

  let filePicker = $state<HTMLInputElement>();
  let restoreButton = $state<HTMLButtonElement>();
  let backupError = $state<UiKey | null>(null);
  /** A backup the teacher chose, waiting for them to confirm. */
  let restoring = $state<{ name: string; file: ProgressFile } | null>(null);

  let panel = $state<HTMLElement>();
  let downloadButton = $state<HTMLButtonElement>();
  /** "Show me" was pressed: the Download button glows for a few seconds. */
  let pointingAtDownload = $state(false);
  let pointingTimeout: ReturnType<typeof setTimeout> | undefined;
  const POINTING_MS = 5_000;

  function stopPointing() {
    clearTimeout(pointingTimeout);
    pointingAtDownload = false;
  }

  $effect(() => stopPointing);

  /** The backup is the last thing in the panel, so go all the way down. */
  function showBackup() {
    clearTimeout(pointingTimeout);
    pointingAtDownload = true;
    pointingTimeout = setTimeout(stopPointing, POINTING_MS);
    panel?.scrollTo({
      top: panel.scrollHeight,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    downloadButton?.focus({ preventScroll: true });
    // Asked for, not merely on screen: on a tall display the buttons are in
    // view the moment Settings opens, before the reminder has been read.
    backupReminder.markSeen(today.day);
  }

  function focus(node: HTMLElement) {
    node.focus();
  }

  function downloadBackup(beforeRestore = false) {
    stopPointing();
    backupReminder.markSeen(today.day);
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(classes.exportProgress(), null, 2)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = progressFileName(new Date(), beforeRestore);
    link.click();
    URL.revokeObjectURL(url);
  }

  /** Reading a file changes nothing: it only opens the confirmation. */
  async function chooseBackup(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const chosen = input.files?.[0];
    // So choosing the same file again still counts as a change.
    input.value = "";
    if (!chosen) return;
    backupError = null;
    const file = parseProgressFile(await chosen.text().catch(() => ""));
    if (file) restoring = { name: chosen.name, file };
    else backupError = "backup.unreadable";
  }

  function restoreBackup() {
    if (!restoring) return;
    if (classes.restoreProgress(restoring.file)) {
      // Everything on screen was read from what the backup just replaced.
      location.reload();
      return;
    }
    restoring = null;
    backupError = "backup.failed";
  }

  function cancelRestore() {
    restoring = null;
    restoreButton?.focus();
  }
</script>

<svelte:window
  onkeydown={(event) => {
    if (event.key === "Escape" && restoring) cancelRestore();
  }}
/>

<div
  class="absolute inset-0 z-50 flex justify-end bg-slate-900/40"
  role="presentation"
  onclick={(event) => event.target === event.currentTarget && onclose()}
>
  <aside
    bind:this={panel}
    class="h-full w-full max-w-md overflow-y-auto bg-white p-4 pr-[max(1rem,env(safe-area-inset-right))] pb-[max(1rem,env(safe-area-inset-bottom))] shadow-xl sm:p-6 sm:pr-[max(1.5rem,env(safe-area-inset-right))] sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]"
    aria-label={t("settings.title")}
  >
    <div class="flex items-start justify-between">
      <h1 class="text-xl font-semibold text-slate-900">
        {t("settings.title")}
      </h1>
      <button
        class="rounded-md border border-slate-300 px-3 py-1 text-sm hover:bg-slate-50"
        onclick={onclose}
      >
        {t("common.close")}
      </button>
    </div>

    {#if backupReminder.due(today.day)}
      <div
        class="mt-4 flex items-center gap-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900"
      >
        <span
          class="size-2.5 shrink-0 rounded-full bg-amber-500"
          aria-hidden="true"
        ></span>
        <p class="flex-1">{t("backup.reminder")}</p>
        <button
          class="shrink-0 rounded-md border border-amber-400 bg-white px-3 py-1 font-medium hover:bg-amber-100"
          onclick={showBackup}
        >
          {t("backup.reminderShow")}
        </button>
      </div>
    {/if}

    <section class="mt-6 space-y-3">
      <h2 class="text-sm font-semibold tracking-wide text-slate-500 uppercase">
        {t("settings.microphone")}
      </h2>
      <select
        class="w-full rounded-md border border-slate-300 px-3 py-2"
        value={settings.deviceId}
        onchange={(event) => app.selectDevice(event.currentTarget.value)}
      >
        <option value="">{t("mic.default")}</option>
        {#each app.microphone.devices.filter((device) => device.deviceId) as device, index (device.deviceId)}
          <option value={device.deviceId}>
            {device.label || t("mic.numbered", { number: index + 1 })}
          </option>
        {/each}
      </select>
      {#if app.microphone.status !== "on"}
        <button
          class="rounded-md border border-slate-400 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
          onclick={() => app.connect()}
        >
          {app.microphone.status === "starting"
            ? t("mic.connecting")
            : t("mic.connect")}
        </button>
      {/if}
    </section>

    <section class="mt-6 space-y-3">
      <div class="flex items-center justify-between gap-3">
        <h2
          class="text-sm font-semibold tracking-wide text-slate-500 uppercase"
        >
          {t("settings.meter")}
        </h2>
        <!-- A plain label and switch, unlike the panel's choice buttons: it
             turns one thing on, rather than picking between options. -->
        <button
          class="flex shrink-0 items-center gap-2 text-sm text-slate-600"
          role="switch"
          aria-checked={settings.showMeter}
          title={t("settings.showMeterHint")}
          onclick={() => (settings.showMeter = !settings.showMeter)}
        >
          {t("settings.showMeter")}
          <span
            class="relative h-5 w-9 rounded-full transition-colors {settings.showMeter
              ? 'bg-slate-900'
              : 'bg-slate-300'}"
            aria-hidden="true"
          >
            <span
              class="absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm transition-transform {settings.showMeter
                ? 'translate-x-4'
                : ''}"
            ></span>
          </span>
        </button>
      </div>
      <LevelMeter
        sceneId={app.scene.id}
        level={app.monitor.level}
        goal={settings.volumeGoal}
        tooLoud={app.monitor.state === "too-loud"}
        onGoalChange={(goal) => settings.setVolumeGoal(goal)}
      />
      <!--
        Munkajelleg-kártyák. Mindegyik a saját hangerő-célját és érkezési
        ritmusát mutatja, és a kiválasztott kártyára a mostani beállítások
        egy megerősített mentéssel ráírhatók: a tanár a vonalat húzva
        hangol, majd elmenti az adott munkajellegre.
      -->
      <div class="grid grid-cols-2 gap-2">
        {#each WORK_TYPES as key (key)}
          {@const active = settings.volumeGoalPreset === key}
          <div
            class="rounded-md border px-2 py-2 text-sm {active
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-300'}"
          >
            <button
              type="button"
              class="block w-full text-left"
              aria-pressed={active}
              onclick={() => chooseWorkType(key)}
            >
              <span class="block font-semibold">
                {t(`goal.${key}.label` as UiKey)}
              </span>
              <span class="block text-xs opacity-80">
                {t(`goal.${key}.hint` as UiKey)}
              </span>
              <span class="mt-1 block text-xs font-medium tabular-nums">
                {workTypeSummary(key)}
              </span>
            </button>
            {#if active}
              <button
                type="button"
                class="mt-1.5 w-full rounded border border-white/40 bg-white/10 px-2 py-1 text-xs font-medium hover:bg-white/20"
                onclick={() => (confirmingSave = key)}
              >
                {t("workType.save")}
              </button>
            {/if}
          </div>
        {/each}
      </div>

      {#if confirmingSave}
        <div
          class="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-slate-800"
          role="alertdialog"
          aria-label={t("workType.save")}
        >
          <p>
            {t("workType.saveQuestion", {
              name: workTypeName(confirmingSave),
              goal: settings.volumeGoal,
              minutes: settings.arrivalMinutes,
            })}
          </p>
          <div class="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              class="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-medium text-white"
              onclick={saveWorkType}
            >
              {t("workType.saveYes")}
            </button>
            <button
              type="button"
              class="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm hover:bg-slate-50"
              onclick={() => (confirmingSave = null)}
            >
              {t("workType.saveNo")}
            </button>
          </div>
        </div>
      {/if}

      <Calibration
        microphone={app.microphone}
        calibration={settings.calibration}
        onCalibrated={(calibration) => (settings.calibration = calibration)}
        onOpenChange={(open) => app.setCalibrating(open)}
      />
    </section>

    <section class="mt-6 space-y-3">
      <h2 class="text-sm font-semibold tracking-wide text-slate-500 uppercase">
        {t("settings.tooLoud")}
      </h2>
      <div class="grid grid-cols-2 gap-2">
        {#each LOUD_RESPONSES as key (key)}
          <button
            class="rounded-md border px-2 py-2 text-left text-sm {settings.loudResponse ===
            key
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-300 hover:bg-slate-50'}"
            onclick={() => (settings.loudResponse = key)}
          >
            <span class="block font-semibold">
              {tIn(app.scene.id, `loud.${key}.label`)}
            </span>
            <span class="block text-xs opacity-80">
              {tIn(app.scene.id, `loud.${key}.hint`)}
            </span>
          </button>
        {/each}
      </div>
    </section>

    <section class="mt-6 space-y-3">
      <h2 class="text-sm font-semibold tracking-wide text-slate-500 uppercase">
        {tIn(app.scene.id, "settings.arrival")}
      </h2>
      <div class="grid grid-cols-3 gap-2">
        {#each ratePresets as [key, preset] (key)}
          <button
            class="rounded-md border px-2 py-2 text-left text-sm {settings.arrivalRatePreset ===
            key
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-300 hover:bg-slate-50'}"
            onclick={() => settings.useArrivalRatePreset(key)}
          >
            <span class="block font-semibold">{t(`rate.${key}`)}</span>
            <span class="block text-xs opacity-80">
              {tIn(app.scene.id, "rate.hint", {
                minutes: preset.minutes,
              })}
            </span>
          </button>
        {/each}
      </div>
      <label class="flex items-center gap-2 text-sm text-slate-600">
        {tIn(app.scene.id, "settings.aboutEvery")}
        <input
          type="number"
          min={MIN_ARRIVAL_MINUTES}
          max={MAX_ARRIVAL_MINUTES}
          step="1"
          value={settings.arrivalMinutes}
          class="w-20 rounded-md border px-2 py-1 text-slate-900 {settings.arrivalRatePreset ===
          'custom'
            ? 'border-slate-900'
            : 'border-slate-300'}"
          oninput={(event) => {
            // Apply as the teacher types, but leave a half-typed or
            // out-of-range value alone until they finish.
            const minutes = event.currentTarget.valueAsNumber;
            if (
              minutes >= MIN_ARRIVAL_MINUTES &&
              minutes <= MAX_ARRIVAL_MINUTES
            )
              settings.setArrivalMinutes(minutes);
          }}
          onchange={(event) => {
            settings.setArrivalMinutes(event.currentTarget.valueAsNumber);
            event.currentTarget.value = String(settings.arrivalMinutes);
          }}
        />
        {t("settings.minutes")}
      </label>
      <label class="flex items-center gap-2 text-sm text-slate-600">
        <input
          type="checkbox"
          class="size-4 shrink-0 accent-slate-900"
          checked={settings.showCounter}
          onchange={(event) =>
            (settings.showCounter = event.currentTarget.checked)}
        />
        {tIn(app.scene.id, "settings.showCounter")}
      </label>
      {#if settings.showCounter}
        <!-- Mit számoljon: az összes megérkezettet, vagy a most itt lévőket. -->
        <div class="grid grid-cols-2 gap-2">
          {#each COUNTER_MODES as key (key)}
            <button
              class="rounded-md border px-2 py-2 text-left text-sm {settings.counterMode ===
              key
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-300 hover:bg-slate-50'}"
              aria-pressed={settings.counterMode === key}
              onclick={() => (settings.counterMode = key)}
            >
              <span class="block font-semibold">
                {tIn(app.scene.id, `counter.${key}.label`)}
              </span>
              <span class="block text-xs opacity-80">
                {tIn(app.scene.id, `counter.${key}.hint`)}
              </span>
            </button>
          {/each}
        </div>
      {/if}
    </section>

    <section class="mt-6 space-y-3">
      <h2 class="text-sm font-semibold tracking-wide text-slate-500 uppercase">
        {t("settings.tryIt")}
      </h2>
      <button
        class="rounded-md border border-slate-400 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
        onclick={() => app.session.summonAll()}
      >
        {tIn(app.scene.id, "settings.summon")}
      </button>
      {#if app.scene.id === "halloween"}
        <details class="group">
          <summary
            class="flex w-fit cursor-pointer list-none items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700 [&::-webkit-details-marker]:hidden"
          >
            <svg
              viewBox="0 0 16 16"
              class="size-3 transition-transform group-open:rotate-90"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M6 3.5 11 8l-5 4.5z" />
            </svg>
            {t("settings.advanced")}
          </summary>
          <button
            class="mt-2 rounded-md border border-slate-400 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            onclick={() => (previewOpen = true)}
          >
            {t("settings.previewHalloween")}
          </button>
        </details>
      {/if}
    </section>

    <section class="mt-6 space-y-3">
      <h2 class="text-sm font-semibold tracking-wide text-slate-500 uppercase">
        {t("backup.title")}
      </h2>
      <p class="text-sm text-slate-600">{t("backup.hint")}</p>
      <div class="flex flex-wrap gap-2">
        <button
          bind:this={downloadButton}
          class="rounded-md border border-slate-400 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
          class:pointing={pointingAtDownload}
          onclick={() => downloadBackup()}
        >
          {t("backup.download")}
        </button>
        <!-- A real button that opens a hidden picker. A picker that is only
             hidden from view takes the focus, and the browser scrolls the
             whole page to bring it on screen. -->
        <button
          bind:this={restoreButton}
          class="rounded-md border border-slate-400 px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
          onclick={() => filePicker?.click()}
        >
          {t("backup.restore")}
        </button>
        <input
          bind:this={filePicker}
          type="file"
          accept=".json,application/json"
          hidden
          onchange={chooseBackup}
        />
      </div>
      {#if backupError}
        <p class="text-sm text-rose-700" role="alert">{t(backupError)}</p>
      {/if}
    </section>

    <p class="mt-6 text-xs text-slate-500">
      {t("settings.savedNote")}
    </p>
  </aside>

  {#if restoring}
    {@const made = new Date(restoring.file.createdAt)}
    <!-- Above the panel, and its backdrop cancels rather than closing both. -->
    <div
      class="absolute inset-0 z-10 flex items-center justify-center bg-slate-900/40 p-4"
      role="presentation"
      onclick={(event) =>
        event.target === event.currentTarget && cancelRestore()}
    >
      <div
        class="flex max-h-full w-full max-w-md flex-col overflow-y-auto rounded-xl bg-white p-6 shadow-xl"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="restore-backup-title"
        aria-describedby="restore-backup-warning"
      >
        <h2
          id="restore-backup-title"
          class="text-lg font-semibold text-slate-900"
        >
          {t("backup.restoreTitle")}
        </h2>

        <!-- What is in the file, so the teacher can tell it is the right one. -->
        <div class="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div class="flex items-center gap-3">
            <svg
              viewBox="0 0 24 24"
              class="size-8 shrink-0 text-slate-400"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"
              />
            </svg>
            <div class="min-w-0">
              <p
                class="truncate text-sm font-medium text-slate-900"
                title={restoring.name}
              >
                {restoring.name}
              </p>
              {#if !isNaN(made.getTime())}
                <p class="text-xs text-slate-500">
                  {t("backup.restoreMade", {
                    date: made.toLocaleDateString(current().locale, {
                      dateStyle: "long",
                    }),
                  })}
                </p>
              {/if}
            </div>
          </div>
          <p
            class="mt-3 text-xs font-semibold tracking-wide text-slate-500 uppercase"
          >
            {t("backup.restoreClasses")}
          </p>
          <ul class="mt-1.5 flex max-h-28 flex-wrap gap-1.5 overflow-y-auto">
            {#each restoring.file.classes as info (info.id)}
              <li
                class="max-w-full truncate rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-sm text-slate-700"
              >
                {className(info.name)}
                <span class="text-slate-500">
                  · {t("backup.restoreCollected", {
                    count: collectedCount(info.sightings),
                  })}
                </span>
              </li>
            {/each}
          </ul>
        </div>

        <p id="restore-backup-warning" class="mt-4 text-sm text-slate-600">
          {t("backup.restoreWarning")}
        </p>
        <button
          class="mt-2 flex items-center gap-1.5 self-start rounded-md text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900"
          onclick={() => downloadBackup(true)}
        >
          <svg
            viewBox="0 0 24 24"
            class="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
          </svg>
          {t("backup.downloadFirst")}
        </button>

        <div class="mt-6 grid grid-cols-2 gap-2">
          <!-- Focused first, so a stray Enter keeps what is here. -->
          <button
            class="rounded-full border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
            onclick={cancelRestore}
            {@attach focus}
          >
            {t("common.cancel")}
          </button>
          <button
            class="rounded-full bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
            onclick={restoreBackup}
          >
            {t("backup.replace")}
          </button>
        </div>
      </div>
    </div>
  {/if}

  {#if previewOpen}
    <HalloweenPreview onclose={() => (previewOpen = false)} />
  {/if}
</div>

<style>
  /* "Show me" points at the Download button: a soft amber glow that breathes
     for five seconds (POINTING_MS) and is then gone. */
  .pointing {
    border-color: var(--color-amber-500);
    background-color: var(--color-amber-50);
    animation: pointing 1s ease-in-out 5;
  }

  @keyframes pointing {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgb(251 191 36 / 0);
    }
    50% {
      box-shadow: 0 0 0 5px rgb(251 191 36 / 0.55);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .pointing {
      animation: none;
      box-shadow: 0 0 0 3px rgb(251 191 36 / 0.55);
    }
  }
</style>
