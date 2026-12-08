/**
 * A Note in the Hungarian Scene is a village signboard: a planed board in a frame
 * of weathered wood, hung on two nails, with the words written on the board.
 * Drawn at the Note's own size, as `scenes/noteArt.ts` explains, so
 * stretching it never thickens the frame.
 */

/** A rectangle inside the Note, in the Note's own pixels. */
export interface BoardRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface SignBoard {
  /** The outer frame, the edge the teacher drags and resizes by. */
  frame: { x: number; y: number; width: number; height: number; rx: number };
  /** The planed board inside it. */
  panel: { x: number; y: number; width: number; height: number; rx: number };
  /** Where the pen draws. */
  writing: BoardRect;
  /** What the pen draws on: the board, held by the frame. */
  surface: BoardRect;
  /** Shallow grain lines along the frame, never across the board. */
  grain: string[];
  grainWidth: number;
  nails: { cx: number; cy: number; r: number }[];
}

export function signBoard(width: number, height: number): SignBoard {
  const unit = Math.min(width, height);
  const pad = unit * 0.03;
  const frame = Math.max(7, unit * 0.07);

  const left = pad;
  const top = pad;
  const right = width - pad;
  const bottom = height - pad;
  const across = right - left;

  const barTop = top + frame / 2;
  const barBottom = bottom - frame / 2;
  const grain = [
    [0.14, 0.34, barTop - frame * 0.1],
    [0.58, 0.78, barTop + frame * 0.08],
    [0.22, 0.4, barBottom + frame * 0.1],
    [0.64, 0.86, barBottom - frame * 0.1],
  ].map(
    ([from, to, y]) =>
      `M ${left + across * from} ${y} Q ${left + across * ((from + to) / 2)} ${y + frame * 0.1} ${left + across * to} ${y}`,
  );

  const margin = Math.max(frame * 0.7, unit * 0.045);
  const nail = Math.max(2.5, frame * 0.16);
  const inset = frame / 2;

  return {
    frame: {
      x: left,
      y: top,
      width: across,
      height: bottom - top,
      rx: frame * 0.5,
    },
    panel: {
      x: left + frame,
      y: top + frame,
      width: across - frame * 2,
      height: bottom - top - frame * 2,
      rx: frame * 0.25,
    },
    writing: {
      left: left + frame + margin,
      right: right - frame - margin,
      top: top + frame + margin * 0.7,
      bottom: bottom - frame - margin * 0.7,
    },
    surface: {
      left: left + frame,
      right: right - frame,
      top: top + frame,
      bottom: bottom - frame,
    },
    grain,
    grainWidth: Math.max(1.5, frame * 0.1),
    nails: [
      { cx: left + inset, cy: top + inset, r: nail },
      { cx: right - inset, cy: top + inset, r: nail },
      { cx: left + inset, cy: bottom - inset, r: nail },
      { cx: right - inset, cy: bottom - inset, r: nail },
    ],
  };
}
