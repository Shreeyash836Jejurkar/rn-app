# Verifying local vs remote chunks (iOS / Xcode)

Re.Pack puts **local** chunks inside the app and **remote** chunks in a separate folder (loaded at runtime). Here’s how to confirm that in Xcode and on disk.

---

## 1. Build the app so bundles exist

Chunks are produced when the JS bundle is built, not by Xcode alone.

- **Dev:** `npm start` then `npx react-native run-ios` — dev server serves the bundle; no chunk files on disk.
- **Release (to see chunks on disk):**  
  `npx react-native run-ios --mode Release`  
  or in Xcode: **Product → Scheme → Edit Scheme → Run → Build Configuration → Release**, then run.

After a **release** build, Re.Pack writes:

- Main bundle (and any **local** chunks) → into the app (or as configured).
- **Remote** chunks → `build/output/ios/remote/` (or your `outputPath`).

---

## 2. In Xcode: see what’s inside the built app

You’re checking that the **.app** contains only the main bundle (and local chunks), and **not** the remote chunk.

1. In Xcode: **Product → Show Build Folder in Finder** (or **Product → Build**, then open the folder).
2. Go to the built app, e.g.  
   `Build/Products/Release-iphonesimulator/MicroFE.app`  
   (or `Debug-iphonesimulator` if you didn’t use Release).
3. **Right‑click `MicroFE.app` → Show Package Contents**.
4. Look for JS/bundle files, e.g.:
   - `main.jsbundle` or similar (main bundle)
   - Any **local** chunk files, if Re.Pack puts them as separate files in the app.

You should **not** see the **remote** chunk file (e.g. `src_RemoteModule_RemoteModule_tsx.chunk.bundle`) inside the .app. If it’s missing from the .app, remote chunks are correctly kept out of the app.

---

## 3. On disk: where remote chunks are

Remote chunks are **not** in the .app; they’re in your project’s build output.

In **Terminal** (or Finder), from the project root:

```bash
# After a release build that emits chunks:
ls -la build/output/ios/remote/
```

You should see something like:

- `src_RemoteModule_RemoteModule_tsx.chunk.bundle` (or the name from your `webpackChunkName`).

So:

- **Inside the .app (Xcode “Show Package Contents”)** = only main bundle + local chunks.
- **Inside `build/output/ios/remote/`** = remote chunks, separate from the app.

---

## 4. Quick checklist

| What to check | Where | Expected |
|---------------|--------|----------|
| Main (and local) JS | Inside `MicroFE.app` (Show Package Contents) | Main bundle present; local chunk if you have one and Re.Pack embeds it. |
| Remote chunk | **Not** inside `MicroFE.app` | Remote chunk file should **not** be in the .app. |
| Remote chunk on disk | `build/output/ios/remote/` | Remote chunk file(s) present after a release build. |

---

## 5. If you don’t see `build/output/ios/remote/`

- Do a **release** build (e.g. `npx react-native run-ios --mode Release` or Xcode with Run configuration set to Release).
- Confirm `rspack.config.mjs` has `extraChunks` with your remote chunk and `outputPath: path.join(__dirname, 'build', 'output', platform, 'remote')`.
- Check the Re.Pack/Rspack build logs for “Writing chunk” or “output” to see where chunks are written.

Once you see the main bundle (and any local chunks) only inside the .app, and the remote chunk only under `build/output/ios/remote/`, your chunks are correctly split in Xcode’s terms (i.e. what gets packaged into the app vs loaded at runtime).
