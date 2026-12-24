# Third-party enemy assets

## Free CC0 character models

Two rigged GLB models are included from **Vuena – Free Low-Poly Characters (CC0)**:
- `zombie/zombie.glb` — source file `GLB/blocky_09_zombie.glb`
- `dark-knight/dark-knight.glb` — source file `GLB/blocky_03_knight.glb`

Source: https://github.com/Vuena/free-low-poly-characters-cc0

Licence: **CC0 1.0 Universal**. The source repository explicitly dedicates the eight sample characters to the public domain; the waiver covers only files in that repository. These two model files may be used, modified and redistributed, including in commercial games, without attribution. The rest of the author's larger paid pack is not included or used.

Technical notes from the source: both are rigged GLB models with a shared 22-bone Mixamo-compatible humanoid skeleton and 10 animation clips (`idle`, `walk`, `run`, `jump`, `fall`, `wave`, `cheer`, `dance`, `punch`, `death`). The source author reports that the files pass the Khronos glTF Validator.

## Integration status

These are real model assets now stored in this repository. They are **not yet connected to the live gameplay spawn/animation code**. The current game remains unchanged until the loader and enemy type mapping are tested against the actual runtime.
