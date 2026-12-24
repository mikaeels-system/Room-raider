# Room Raider — audited dark-fantasy enemy assets

Last reviewed: 24 December 2026.

## Visual target

Dark fantasy / horror: threatening silhouettes, detailed anatomy, worn armour, grimy PBR materials and readable shapes at first-person combat distance.

"Maximum performance target" is treated as **maximum visual quality subject to a strict real-time budget**, not unlimited polygon counts. High-detail source models must be decimated and texture-optimized before gameplay.

## Strong free candidates verified

All CC0 models below can be used in commercial projects without attribution. Their individual pages and file variants must still be checked before import.

| Enemy | Candidate source | Verified technical facts | Current suitability |
|---|---|---|---|
| Zombie | [Polyy.AI 3D Zombies Pack](https://polyyai.itch.io/3d-zombies-pack) | 16 zombie characters; average 11k triangles; 52-bone humanoid rig; PBR; 5 clips (Idle, Shamble, Drag, Reach, Attack); CC0. Name-your-price/free download. | **Best first choice** for the Zombie family. No asset downloaded into this repo yet. |
| Goblin | [Grab3D Goblin Tinkerer](https://grab3d.com/models/characters/goblin/) | CC0; separate rigged GLB with Walk/Run; 800k source triangles, 400k light mesh; 1K light textures. | Good appearance concept, but too dense for direct use; decimation and review required. |
| Orc | [Grab3D Orc](https://grab3d.com/models/characters/orc/) | CC0; separate rigged GLB with Walk/Run; 779k source triangles, 390k light mesh; 1K light textures. | Strong fantasy character base, but very high poly; requires decimation/LOD. |
| Skeleton | [Grab3D Human Skeleton](https://grab3d.com/blog/rigged-character-unity-godot-unreal/) | CC0 rigged character set includes a human skeleton; 24-bone humanoid rig and Walk/Run clips; 216k–300k triangles. | Suitable base; weapon/shield and dark material treatment still needed. |
| Mutant | [Mint scary monster / stitched monster](https://mint.gg/free-3d-horror-models) | CC0 static GLB candidates, around 19k triangles. No rig/animations on these static catalogue models. | Good visual base only; must be rigged. |
| Bandit | [Grab3D Pirate Captain](https://grab3d.com/models/characters/page/2/) | CC0 detailed human character candidate. Confirm rigged download and animation clips on the individual page before selection. | Candidate only; may need weapon and clothing changes. |
| Demon | [Mint realistic horror monsters](https://mint.gg/free-3d-models/collection/zombies-undead-monsters/realistic) | CC0 static creature GLBs; typically about 18.5k–20k triangles. No rig/animations. | Candidate base only; rigging required. |
| Dark Knight | [Grab3D Armored Knight](https://grab3d.com/blog/rigged-character-unity-godot-unreal/) | CC0; rigged humanoid set includes Walk/Run; 216k–300k triangles; 2K PBR. | Strong starting point; helmet/weapon/material variant and decimation required. |
| Spider | [Grab3D Giant Forest Spider](https://grab3d.com/models/creatures/giant-forest-spider/) | CC0 static high-detail GLB; 800k source triangles, 400k light mesh; 1K light textures. No rig confirmed. | Strong visual base; needs eight-leg rig and decimation. |
| Giant Rat | [Grab3D Rat](https://grab3d.com/models/animals/rat/) | CC0 static high-detail GLB; 800k source triangles, 400k light mesh; 1K light textures. No rig. | Good visual base; needs quadruped rig and decimation. |

### Important correction

The Mint catalogue models are static meshes, not animated characters. The Grab3D high-detail rigged variants listed above include only Walk and Run and have very high polygon counts. The Polyy.AI zombie pack is the strongest fully animated CC0 candidate found so far. Do not label a candidate as "integrated", "rigged" or "game-ready" until its actual downloaded file has been inspected and tested.

## Performance budgets for the browser game

Initial targets to profile (not universal hard limits):

- Close / active LOD: 25k–40k triangles per visible enemy.
- Mid-distance LOD: 8k–15k triangles.
- Far LOD: 2k–5k triangles or a silhouette impostor.
- Texture maps: 1K–2K for active characters; use 4K only for a justified close-up.
- Share materials and texture atlases where practical.
- Preload by wave; do not load all ten full-detail source meshes at startup.
- Limit shadow-casting lights and use simplified collision shapes.
- Use KTX2/Basis texture compression and mesh compression only after validating the Three.js decoder path.

## Rigging and animation requirements

Humanoid characters: Idle, Walk, Run, Attack, Hit, Death. Add Block for Skeleton/Dark Knight; Aim/Shoot/Reload for Bandit; SpecialAttack for Mutant/Demon.

Creature characters: separate Spider eight-leg rig and Rat quadruped rig. Do not force a humanoid skeleton onto them.

Free pipeline: Blender + Rigify/manual weight cleanup, export GLB, inspect with glTF Validator, then load in a Three.js preview and test each clip.

## Repository status

- The earlier blocky Zombie and Knight samples were removed from active asset folders; they were never wired into gameplay.
- No new dark-fantasy binary model has yet been downloaded, validated or committed.
- The live `index.html` and game spawn logic remain untouched.
- Next action is to obtain the free Zombie pack and selected CC0 bases, validate licences and files, optimize, rig where needed, and only then integrate.
