# Dark-fantasy enemy asset replacement

## Visual target

Room Raider's enemy art direction is now **dark fantasy**, with detailed silhouettes, grim materials, threatening anatomy and readable shapes at first-person combat distance. Do not use the previous blocky CC0 sample Zombie/Knight as final gameplay art.

Performance target: maximum visual quality, while keeping the browser game responsive. Every imported model must be profiled and optimized; do not assume that a free model is game-ready.

## Licensing-safe candidates investigated

| Enemy use | Candidate | Technical / licence notes | Decision |
|---|---|---|---|
| Zombie | [Zombie Male, CodeLove](https://models.codelove.in/models/q-animated-characters-zombie-male/) | 4,046 triangles, rigged GLB, 10 clips, CC0, 188 KB. Low-poly rather than photoreal. | Possible fallback, not final dark-fantasy art |
| Skeleton | [KayKit Skeletons](https://kaylousberg.itch.io/kaykit-skeletons) | Four rigged skeleton variants, shared animation pack; CC0. Stylized low-poly. | Possible fallback |
| Orc | [Orc Cook, almighty3d](https://github.com/founden-bot/free-rigged-game-characters) | 8,660 triangles, 78-bone rig, idle/walk/run/attack/hurt, CC0. Stylized. | Possible fallback |
| Rat / creature base | [War Boar, almighty3d](https://github.com/founden-bot/free-rigged-game-characters) | 7,316 triangles, 37-bone quadruped rig, walk clip, CC0. Not a rat; would need redesign. | Possible base only |
| Zombie / Demon / Spider / other horror creatures | [Horror Monsters & Zombies pack](https://akuyzer.itch.io/horror-monsters-zombies-pack) | 13 PBR GLB/FBX creatures, 10 rigged, around 14k triangles each (except one 1.9M outlier). Rigged but no animation clips. Commercial game use permitted; raw file redistribution is prohibited. | Best visual match found, but cannot place raw GLBs in this public source repository or expose them as loose files. Requires a distribution method consistent with licence or written permission |
| Dark Knight / Goblin / Witch | [Dark Fantasy Knight free pack](https://darkplates.itch.io/dark-fantasy-knight-free) | 70-bone rig and 313 clips; 517,488 triangles and 4K textures. Licence permits use in end products but explicitly prohibits uploading raw/extractable files to public repositories. | Not suitable for direct public-repo asset commit; needs heavy optimization and compliant packaging |

## Why the earlier two models were removed

The first Zombie and Knight GLBs were blocky low-poly characters and do not meet the requested visual direction. They were not wired into the live game. They have been removed from the project asset folders so they cannot accidentally be selected as final enemy art. Their original third-party CC0 pack remains linked in the source history.

## Integration acceptance checklist

- A real GLB with mesh, skin weights, skeleton and appropriate materials.
- Rig and clip names inspected before wiring into gameplay.
- Enemy-specific animation mapping: idle, locomotion, attack, hit and death where available.
- Spider and Rat use quadruped/creature rigs, not a humanoid rig.
- Optimize meshes, textures and materials; create LODs where useful.
- Test all ten enemies in the existing Three.js renderer before replacing live spawn logic.
- Keep third-party assets out of the public repository if their licence prohibits raw/extractable redistribution.

## Current status

This document records source research and licence screening only. It does not claim that all ten final dark-fantasy models have been acquired, optimized or integrated. The live game has not been changed by this asset-selection pass.
