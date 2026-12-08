/**
 * What the menus and the Scene's sign say about Pumpkin Hollow on a given
 * day: that something new comes every school day, or how long is left.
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
