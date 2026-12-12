/**
 * What the menus and the Scene's sign say about a Limited-time Scene on a
 * given day: that something new comes every school day in Pumpkin Hollow,
 * or how long it, or Snowdrift, has left.
 */

import { t, type UiKey } from "#lib/i18n/index.svelte.ts";
import type { SceneId } from "#lib/scenes/types.ts";

/**
 * A Scene's hint in a menu, under its name. Minden jelenet ugyanazt kapja: a
 * Halloween sem hirdeti magát ideiglenesnek, és nincs szezonális tippje.
 */
export function sceneHint(id: SceneId): string {
  return t(`scene.${id}.hint` as UiKey);
}
