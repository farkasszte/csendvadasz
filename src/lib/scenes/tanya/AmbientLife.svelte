<script lang="ts">
  // Csendvadász: a magyar változat módosítása (lásd NOTICE.md)
  /**
   * A tanya élő díszlete: egy messzi fecskerajtás száll át az égen. Ugyanaz a
   * szerepe, mint a magyar táj darvainak: az üres jelenet ne tűnjön
   * hibának, de az állatokkal soha ne versengjen — kicsi, tompa, és nem arany
   * (az arany a ritka állatok jele).
   *
   * A rajz az `ambient/` mappában van; a hely és az ütem itt.
   */

  let { ambientArt }: { ambientArt: Record<string, string> } = $props();
</script>

<div
  class="tanya-birds pointer-events-none absolute top-[12%] left-0 w-[24%]"
  style="z-index:700;"
>
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html ambientArt["far-birds"]}
</div>
