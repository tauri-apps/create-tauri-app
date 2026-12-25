---
"create-tauri-app": patch
"create-tauri-app-js": patch
---

Remove `crate-type = ["staticlib", "cdylib", "rlib"]` from `[lib]` section to speed up builds. (they're no longer needed as tauri-cli now passes `--crate-type` directly for mobile through `cargo rustc`, see https://github.com/tauri-apps/tauri/pull/16889)
