# Room Raider enemy 3D assets

This folder is the integration target for the ten-enemy roster. The JSON manifest is the source of truth for enemy IDs, roles, scale guidance, and expected animation clip names.

## Important status

The manifest is a specification, **not** a set of finished 3D models. No rigged meshes or animation data are included yet. Do not treat placeholder art or concept images as production assets.

## Required model deliverable

For each enemy, deliver one optimized binary glTF file:

`assets/enemies/<id>/<id>.glb`

Each file should contain:
- A skinned mesh with a humanoid or creature-appropriate armature.
- Clean skin weights with no visible joint collapse during the supplied animations.
- PBR base-colour, normal, metallic and roughness maps where needed.
- An origin at the centre of the feet/ground contact point; consistent forward and up axes.
- Named animation clips matching `manifest.json`.
- No embedded audio, cameras, lights, or unused scene objects.

## Animation checklist

At minimum: `Idle`, `Walk`, `Run`, `Attack`, `Hit`, `Death`, and `Spawn`. The manifest lists additional clips for shield users, the bandit, and boss-type enemies. Keep animation loops seamless where appropriate. Attack clips should have a clear wind-up, impact moment, and recovery.

## Browser performance targets

These are practical starting targets, not hard engine limits:
- Aim for 10k–25k triangles per regular enemy and up to 40k for bosses.
- Use 1K textures for regular enemies; reserve 2K for bosses if needed.
- Prefer one skinned mesh per character where practical and share materials.
- Keep animation clips in the same GLB so the browser loads one asset per enemy.
- Test on a mid-range Android phone as well as desktop.
- Load assets by wave and release unused GPU resources.

## Character direction

| ID | Role | Signature behaviour |
|---|---|---|
| zombie | Basic melee | Uneven limp and forward lunge |
| goblin | Fast attacker | Low stance, quick darting attacks |
| orc | Heavy enemy | Broad stance and powerful slow swings |
| skeleton | Sword and shield | Sword strike and readable shield block |
| mutant | Boss-type | Distorted silhouette, charge and heavy swipe |
| bandit | Armed human | Weapon aim, firing and reload |
| demon | Supernatural | Horned silhouette, claw attack and energy attack |
| dark-knight | Armoured elite | Heavy armour, sword strike and block |
| spider | Fast crawler | Eight-leg crawl and pounce |
| giant-rat | Swarm enemy | Low scuttle and bite/lunge |

## Integration safety

Do not replace the playable game entry point until the game loader can successfully load at least one model, play its idle/attack/death clips, and fall back cleanly if a model is missing. Add models incrementally, then test mobile memory use and frame rate.
