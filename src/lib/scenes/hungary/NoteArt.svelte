<script lang="ts">
  /**
   * A Note in the Hungarian Scene: a village signboard, planed wood in a frame of
   * weathered farm timber, on two nails, with a small carved heart where a
   * woodworker would have left one. Drawn at the Note's own size
   * (`hungary/noteShape.ts`), so stretching it never thickens the frame.
   */

  import { signBoard } from "#lib/scenes/hungary/noteShape.ts";

  let { width, height }: { width: number; height: number } = $props();

  const shape = $derived(signBoard(width, height));
</script>

<svg {width} {height} viewBox="0 0 {width} {height}" aria-hidden="true">
  <!-- The frame, then the planed board inside it. -->
  <rect
    x={shape.frame.x}
    y={shape.frame.y}
    width={shape.frame.width}
    height={shape.frame.height}
    rx={shape.frame.rx}
    fill="#7a5a3d"
  />
  <rect
    x={shape.frame.x}
    y={shape.frame.y}
    width={shape.frame.width}
    height={shape.frame.height}
    rx={shape.frame.rx}
    fill="#2b2b3a"
    opacity="0.12"
  />
  <rect
    x={shape.panel.x}
    y={shape.panel.y}
    width={shape.panel.width}
    height={shape.panel.height}
    rx={shape.panel.rx}
    fill="#f0d9b4"
  />
  <!-- The board's own shade, along the top edge and down the left. -->
  <rect
    x={shape.panel.x}
    y={shape.panel.y}
    width={shape.panel.width}
    height={shape.panel.height * 0.22}
    rx={shape.panel.rx}
    fill="#c9a878"
    opacity="0.55"
  />

  {#each shape.grain as line, index (index)}
    <path
      d={line}
      fill="none"
      stroke="#5c4334"
      stroke-width={shape.grainWidth}
      stroke-linecap="round"
      opacity="0.35"
    />
  {/each}

  {#each shape.nails as nail, index (index)}
    <circle cx={nail.cx} cy={nail.cy} r={nail.r} fill="#5c4334" />
    <circle
      cx={nail.cx - nail.r * 0.3}
      cy={nail.cy - nail.r * 0.3}
      r={nail.r * 0.35}
      fill="#c9a878"
    />
  {/each}
</svg>
