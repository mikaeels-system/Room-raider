/**
 * Room Raider enemy GLB loader.
 *
 * This is an integration utility, not a replacement game entry point.
 * Pass the THREE namespace and a GLTFLoader instance from the game's existing
 * Three.js build so models share the same Three.js runtime.
 *
 * Usage:
 *   const registry = await createEnemyRegistry({
 *     THREE, gltfLoader, scene,
 *     manifestUrl: './assets/enemies/manifest.json',
 *     onStatus: (id, status, detail) => { ... }
 *   });
 *   const enemy = await registry.spawn('zombie', { x: 0, y: 0, z: -5 });
 *   enemy.play('Walk');
 *   // In the game's animation/update loop: registry.update(deltaSeconds)
 *   // On despawn: registry.disposeInstance(enemy)
 */

const BASE_CLIPS = ['Idle', 'Walk', 'Run', 'Attack', 'Hit', 'Death', 'Spawn'];

export async function createEnemyRegistry({
  THREE,
  gltfLoader,
  scene,
  manifestUrl = './assets/enemies/manifest.json',
  onStatus = () => {},
  fetchImpl = globalThis.fetch,
  cloneModel = (root) => root.clone(true),
} = {}) {
  if (!THREE || !gltfLoader || !scene) {
    throw new Error('createEnemyRegistry requires THREE, gltfLoader and scene.');
  }
  if (typeof fetchImpl !== 'function') throw new Error('A fetch implementation is required.');

  const response = await fetchImpl(manifestUrl);
  if (!response.ok) throw new Error(`Enemy manifest request failed: HTTP ${response.status}`);
  const manifest = await response.json();
  if (!Array.isArray(manifest.enemies)) throw new Error('Enemy manifest has no enemies array.');

  const definitions = new Map(manifest.enemies.map((entry) => [entry.id, entry]));
  const loaded = new Map();
  const active = new Set();

  async function load(id) {
    if (loaded.has(id)) return loaded.get(id);
    const definition = definitions.get(id);
    if (!definition) throw new Error(`Unknown enemy type: ${id}`);

    const url = `./assets/enemies/${id}/${id}.glb`;
    onStatus(id, 'loading', url);
    const promise = gltfLoader.loadAsync(url).then((gltf) => {
      if (!gltf?.scene) throw new Error(`GLB has no scene: ${url}`);
      const root = gltf.scene;
      root.scale.setScalar(Number(definition.scale) || 1);
      root.traverse((node) => {
        if (node.isMesh) {
          node.castShadow = true;
          node.receiveShadow = true;
          if (node.material) {
            const materials = Array.isArray(node.material) ? node.material : [node.material];
            for (const material of materials) {
              if ('roughness' in material && material.roughness == null) material.roughness = 0.8;
            }
          }
        }
      });

      const clips = gltf.animations || [];
      const clipNames = new Set(clips.map((clip) => clip.name));
      const required = definition.clips || BASE_CLIPS;
      const missing = required.filter((name) => !clipNames.has(name));
      const mixer = clips.length ? new THREE.AnimationMixer(root) : null;
      const actions = new Map();
      if (mixer) {
        for (const clip of clips) actions.set(clip.name, mixer.clipAction(clip));
      }
      const asset = { id, definition, root, mixer, actions, clipNames, missing };
      loaded.set(id, asset);
      onStatus(id, missing.length ? 'loaded-with-missing-clips' : 'ready', { url, missing, clips: [...clipNames] });
      return asset;
    }).catch((error) => {
      loaded.delete(id);
      onStatus(id, 'error', String(error?.message || error));
      throw error;
    });
    loaded.set(id, promise);
    return promise;
  }

  async function spawn(id, position = { x: 0, y: 0, z: 0 }) {
    const asset = await load(id);
    const root = cloneModel(asset.root);
    root.position.set(position.x || 0, position.y || 0, position.z || 0);

    // Each instance needs its own mixer; cloned skinned meshes should use
    // SkeletonUtils.clone in the game integration if the model is skinned.
    const instance = {
      id,
      root,
      mixer: asset.mixer ? new THREE.AnimationMixer(root) : null,
      actions: new Map(),
      play(name, { loop = true, clampWhenFinished = false, fade = 0.12 } = {}) {
        if (!this.mixer) return false;
        const clip = [...asset.actions.keys()].includes(name)
          ? asset.actions.get(name).getClip()
          : null;
        if (!clip) return false;
        let action = this.actions.get(name);
        if (!action) {
          action = this.mixer.clipAction(clip);
          this.actions.set(name, action);
        }
        for (const [otherName, other] of this.actions) {
          if (otherName !== name && other.isRunning()) other.fadeOut(fade);
        }
        action.reset();
        action.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
        action.clampWhenFinished = clampWhenFinished;
        action.fadeIn(fade).play();
        return true;
      },
    };
    scene.add(root);
    active.add(instance);
    if (instance.actions.has('Spawn') || asset.clipNames.has('Spawn')) {
      instance.play('Spawn', { loop: false });
    } else if (asset.clipNames.has('Idle')) {
      instance.play('Idle');
    }
    return instance;
  }

  function update(deltaSeconds) {
    for (const instance of active) instance.mixer?.update(deltaSeconds);
  }

  function disposeInstance(instance) {
    if (!active.has(instance)) return;
    active.delete(instance);
    scene.remove(instance.root);
    instance.mixer?.stopAllAction();
    // Geometry/material disposal is intentionally not done here: cloned
    // instances may share resources. Dispose shared assets only at teardown.
  }

  function dispose() {
    for (const instance of [...active]) disposeInstance(instance);
    for (const assetOrPromise of loaded.values()) {
      Promise.resolve(assetOrPromise).then((asset) => {
        asset.mixer?.stopAllAction();
      }).catch(() => {});
    }
    loaded.clear();
  }

  return {
    manifest,
    definitions,
    load,
    spawn,
    update,
    disposeInstance,
    dispose,
    getLoadedIds: () => [...loaded.keys()],
    getActiveCount: () => active.size,
  };
}
