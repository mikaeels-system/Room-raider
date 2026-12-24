# Room Raider — 3D character production prompts

Use this file as the source brief when creating the ten individual rigged models. Each character must be delivered as its own GLB. These are production prompts, not generated model files.

## Shared requirements

- **Visual style:** Grounded, cinematic survival-horror realism; believable anatomy and materials; readable silhouette at mobile-screen distance; gritty but not excessively gory.
- **Technical:** Real-time game asset; clean topology; deformation-ready edge flow; full skeletal rig with painted skin weights; PBR materials; packed textures; glTF 2.0 binary GLB; metre units; Y up; character faces +Z; origin centred between feet; no cameras, lights, floor, or unused objects.
- **Performance budget:** Target 15,000–25,000 triangles for standard enemies and 30,000–40,000 for bosses; 1K textures for standard enemies and up to 2K for bosses; keep draw calls and materials low.
- **Animation clips:** Create separate named clips: Idle, Walk, Run, Attack, Hit, Death, Spawn. Looped locomotion must be seamless. Attack must have wind-up, contact and recovery. Root motion should be disabled; animate in place.
- **Rigging:** Humanoid characters use a clean deform skeleton with pelvis, spine, chest, neck, head, clavicles, upper/lower arms, hands, upper/lower legs and feet. Creature rigs must include all major deforming joints. Add weapon/shield attachment bones where needed.

## Character prompts

### 1. Zombie (`zombie`)
A gaunt adult undead humanoid with pallid damaged skin, torn dark clothing, uneven shoulders and a distinct limp. Keep the face readable, with cloudy eyes and restrained decay. Animation personality: dragging uneven walk, sudden forward lunge, recoil on hit, collapse on death.

**Output path:** `assets/enemies/zombie/zombie.glb`

### 2. Goblin (`goblin`)
A short, wiry, dangerous goblin with long ears, sinewy limbs, hunched posture, mottled olive skin and ragged scavenged armour. Animation personality: low fast run, darting side steps, quick claw or dagger strike, agile fall.

**Output path:** `assets/enemies/goblin/goblin.glb`

### 3. Orc (`orc`)
A towering broad-shouldered orc with heavy musculature, tusks, scarred green-grey skin and crude battle-worn armour. Animation personality: weighty deliberate walk, powerful two-handed overhead attack, strong stagger and heavy fall.

**Output path:** `assets/enemies/orc/orc.glb`

### 4. Skeleton (`skeleton`)
A realistic animated skeleton warrior with anatomically coherent bones, weathered bone material, battered shield and short sword. Include sword and shield as separate attached meshes. Animation personality: guarded walk, readable shield block, sword slash, bones scatter subtly on death.

**Output path:** `assets/enemies/skeleton/skeleton.glb`

### 5. Mutant (`mutant`)
A large boss creature with asymmetrical mutated anatomy, oversized forearms, layered scar tissue and a distinctive silhouette. Keep joints plausible and deformable. Animation personality: intimidating idle, charging attack, heavy sweeping strike, dramatic stagger and boss death.

**Output path:** `assets/enemies/mutant/mutant.glb`

### 6. Bandit (`bandit`)
A hostile human scavenger wearing layered practical post-apocalyptic clothing, face covering, utility belt and a compact fictional game firearm. No real-world branding. Include a weapon attachment bone. Animation personality: alert idle, tactical jog, aim, fire, reload and hit/death reactions.

**Output path:** `assets/enemies/bandit/bandit.glb`

### 7. Demon (`demon`)
A powerful supernatural humanoid with horns, digitigrade legs, clawed hands, leathery wings folded close to the back and subtle emissive markings. Animation personality: predatory idle, stalking run, claw strike and supernatural blast gesture.

**Output path:** `assets/enemies/demon/demon.glb`

### 8. Dark Knight (`dark-knight`)
An imposing elite warrior in dark, worn plate armour with a closed helmet, layered pauldrons, sword and shield. Armour must be attached to the rig and not obstruct joints. Animation personality: heavy armoured walk, deliberate sword strike, shield block and powerful stagger.

**Output path:** `assets/enemies/dark-knight/dark-knight.glb`

### 9. Spider (`spider`)
A large frightening eight-legged spider with realistic chitin, articulated legs, compact abdomen and readable front-facing eyes. Rig all eight legs with clean multi-joint chains. Animation personality: coordinated crawl, rapid scuttle, body lift and forward pounce.

**Output path:** `assets/enemies/spider/spider.glb`

### 10. Giant Rat (`giant-rat`)
A large diseased-looking but non-gory rat with coarse fur, long tail, strong hind legs, whiskers and prominent incisors. Rig spine, neck, jaw, tail and all four limbs. Animation personality: low scuttle, sudden bite lunge, recoil and collapse.

**Output path:** `assets/enemies/giant-rat/giant-rat.glb`


## Acceptance checklist

Before adding a GLB to the live game:
1. Confirm it opens in a glTF 2.0 viewer and contains a skinned mesh and skeleton.
2. Confirm all required clips exist with exact names and play without broken joints.
3. Confirm the model faces +Z, stands on Y=0, and has a sensible metre-scale height.
4. Confirm textures are packed and materials render correctly under neutral lighting.
5. Test on a mid-range mobile device for memory use and frame rate.
6. Add one model at a time; preserve a fallback if a model fails to load.

**Important:** Never rename a still image or static mesh to `.glb`. A valid GLB must contain actual mesh, rig, skinning, materials and animation data.
