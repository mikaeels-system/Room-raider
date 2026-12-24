# Room Raider — dark fantasy enemy asset plan

## Art direction and performance target

Final direction: **dark fantasy**, with realistic/stylized-realistic anatomy, grimy PBR surfaces, threatening silhouettes, damaged armour and readable shapes in the first-person camera.

The free CC0 Mint library has a broad catalogue of individual GLBs in this style. Its listed monster models are generally about 18.5k–20k triangles and 1.2–2.7 MB, which is a reasonable starting point for a detailed browser game. These are not automatically game-ready animated characters: the listed files are **static meshes**, not rigged models. CC0 allows use, modification and redistribution, including commercial use. Source catalogue: https://mint.gg/free-3d-models/collection/zombies-undead-monsters

## Proposed roster mapping

| Room Raider enemy | Free CC0 source candidate | Planned use |
|---|---|---|
| Zombie | https://mint.gg/free-3d-models/realistic-zombie-man | Standard undead |
| Goblin | https://mint.gg/free-3d-models/goblin-shaman | Fast smaller attacker; remove/adjust staff if needed |
| Orc | https://mint.gg/free-3d-models/orc-warrior | Heavy melee enemy |
| Skeleton | https://mint.gg/free-3d-models/armored-skeleton-knight | Sword-and-shield undead |
| Mutant | https://mint.gg/free-3d-models/stitched-monster-character or https://mint.gg/free-3d-models/forest-troll | Large boss-type creature |
| Bandit | https://mint.gg/free-3d-models/masked-thief-character | Human raider; add weapon/gear in Blender if required |
| Demon | https://mint.gg/free-3d-models/armored-demon-lord | Supernatural heavy enemy |
| Dark Knight | https://mint.gg/free-3d-models/armored-fantasy-knight | Armoured elite; distinct material/weapon treatment from Skeleton |
| Spider | https://mint.gg/free-3d-models/giant-spider-monster | Fast crawling enemy |
| Giant Rat | https://mint.gg/free-3d-models/brown-rat | Scale up for swarm enemy; quadruped rig required |

## Rigging and animation

The Mint GLBs above are static meshes. They do **not** include skeletons, skin weights or animation clips. They must not be described as rigged until that work is completed.

Free workflow:
1. Download each CC0 GLB from its model page.
2. Import into Blender (free/open-source).
3. Rig humanoids and creatures with appropriate skeletons; use separate quadruped/creature rigs for Spider and Rat.
4. Create/retarget Idle, Walk/Run, Attack, Hit and Death clips.
5. Export each validated character as GLB.
6. Test GLB import, scale, orientation, materials, animation and performance in a separate Three.js preview before wiring into the live game.

## Acceptance / performance checks

- Aim for approximately 20k triangles per enemy as the initial high-detail budget; profile before increasing it.
- Keep embedded textures around 1K–2K where possible; avoid unnecessary 4K maps.
- Use one or a small number of materials per enemy.
- Add LODs for enemies at distance and limit simultaneous animated enemies.
- Ensure every model's feet/base are correctly grounded and its forward axis matches the game.
- Check skinning deformations at shoulders, elbows, knees, jaw, wings and creature limbs.
- Verify that each required clip exists and loops correctly.
- Only after the preview passes should the live game spawn/animation code be changed.

## Removed blocky samples

The previously committed Vuena blocky Zombie and Knight samples were removed from the asset folders because they do not match the selected art direction. They were never connected to live gameplay. The old source files remain in Git history; do not restore them as final game art.

## Status

- [x] Dark-fantasy visual direction selected.
- [x] Previous blocky GLBs removed from active asset folders.
- [x] Ten free CC0 source candidates identified.
- [ ] Download and validate the ten GLBs.
- [ ] Rig and animate the ten characters.
- [ ] Optimize and create LODs.
- [ ] Preview all models in Three.js.
- [ ] Integrate and test gameplay mapping.

No paid generation credits or subscription services are required for this workflow. This plan does not claim that the ten models have already been downloaded, rigged or integrated.
