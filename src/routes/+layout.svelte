<script lang="ts">
  // Csendvadász: a magyar változat módosítása (lásd NOTICE.md)
  import "./layout.css";
  import { current, initializeLanguage } from "#lib/i18n/index.svelte.ts";
  import { onMount } from "svelte";

  let { children } = $props();

  onMount(initializeLanguage);

  $effect(() => {
    document.documentElement.lang = current().locale;
  });
</script>

{@render children()}
