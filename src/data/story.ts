/**
 * The scenes of the story, in order. To add one:
 *   1. Put two pictures in public/images/story: name.webp (1760 wide) and name-sm.webp (880 wide).
 *   2. Add the name here, in its place.
 *   3. Add its text under `story.scenes` in the five files of src/i18n. The build says if one is missing.
 */
export const scenes = ['home', 'attack', 'escape', 'ruins', 'training', 'perla', 'horizon', 'flight'] as const
export type SceneId = (typeof scenes)[number]
