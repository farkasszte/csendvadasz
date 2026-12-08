<script lang="ts">
  /**
   * A Note a tanyán: meszelt deszkatábla zöldre mázolt keretben, szegekkel,
   * és egy apró festett szívvel a sarkában — ahogy a tanyasi kapukra szokás.
   * A Note saját méretében rajzoljuk (`tanya/noteShape.ts`), ezért a
   * nyújtás nem vastagítja a keretet.
   */

  import { tanyaBoard } from "#lib/scenes/tanya/noteShape.ts";

  let { width, height }: { width: number; height: number } = $props();

  const shape = $derived(tanyaBoard(width, height));
</script>

<svg {width} {height} viewBox="0 0 {width} {height}" aria-hidden="true">
  <!-- A keret, majd a meszelt deszka. -->
  <rect
    x={shape.frame.x}
    y={shape.frame.y}
    width={shape.frame.width}
    height={shape.frame.height}
    rx={shape.frame.rx}
    fill="#5f7f4a"
  />
  <rect
    x={shape.frame.x}
    y={shape.frame.y}
    width={shape.frame.width}
    height={shape.frame.height}
    rx={shape.frame.rx}
    fill="#2b2b3a"
    opacity="0.1"
  />
  <rect
    x={shape.panel.x}
    y={shape.panel.y}
    width={shape.panel.width}
    height={shape.panel.height}
    rx={shape.panel.rx}
    fill="#f6f2e6"
  />
  <!-- A deszka saját árnyéka felül és balra. -->
  <rect
    x={shape.panel.x}
    y={shape.panel.y}
    width={shape.panel.width}
    height={shape.panel.height * 0.2}
    rx={shape.panel.rx}
    fill="#ddd6c2"
    opacity="0.7"
  />

  {#each shape.grain as line, index (index)}
    <path
      d={line}
      fill="none"
      stroke="#b9ab8a"
      stroke-width={shape.grainWidth}
      stroke-linecap="round"
      opacity="0.45"
    />
  {/each}

  {#each shape.nails as nail, index (index)}
    <circle cx={nail.cx} cy={nail.cy} r={nail.r} fill="#6b6b5a" />
    <circle
      cx={nail.cx - nail.r * 0.3}
      cy={nail.cy - nail.r * 0.3}
      r={nail.r * 0.35}
      fill="#d8d2bd"
    />
  {/each}

  <!-- Apró festett szív a bal alsó sarokban. -->
  <path
    d="M{shape.panel.x + shape.panel.width * 0.06} {shape.panel.y +
      shape.panel.height * 0.86}
       c -4 -5, -11 -1, -6 5 c 2 3, 6 6, 6 6
       c 0 0, 4 -3, 6 -6 c 5 -6, -2 -10, -6 -5 z"
    fill="#c9483a"
    opacity="0.7"
  />
</svg>
