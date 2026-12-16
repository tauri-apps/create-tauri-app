// Copyright 2019-2022 Tauri Programme within The Commons Conservancy
// SPDX-License-Identifier: Apache-2.0
// SPDX-License-Identifier: MIT

export default {
  async fetch(request, env) {
    const { pathname, searchParams } = new URL(request.url);

    if (pathname.startsWith("/sh")) {
      return env.ASSETS.fetch(
        new URL("/scripts/create-tauri-app.sh", request.url),
      );
    }

    if (pathname.startsWith("/ps")) {
      return env.ASSETS.fetch(
        new URL("/scripts/create-tauri-app.ps1", request.url),
      );
    }

    if (pathname.startsWith("/v")) {
      const [, version, script] = /^\/v\/(.+?)\/(sh|ps)/g.exec(pathname);
      const ext = script === "ps" ? "ps1" : "sh";

      const res = await fetch(
        `https://github.com/tauri-apps/create-tauri-app/releases/download/create-tauri-app-v${version}/create-tauri-app.${ext}`,
      );

      return new Response(await res.text(), {
        headers: { "Content-Type": "text/plain" },
      });
    }

    if (pathname.startsWith("/download/bin")) {
      const tag = searchParams.get("tag");
      const arch = searchParams.get("arch");
      const ext = searchParams.get("ext");
      const supportedArchitectures = [
        "aarch64-apple-darwin",
        "x86_64-apple-darwin",
        "armv7-unknown-linux-gnueabihf",
        "aarch64-unknown-linux-gnu",
        "aarch64-unknown-linux-musl",
        "x86_64-unknown-linux-gnu",
        "x86_64-unknown-linux-musl",
        "x86_64-pc-windows-msvc",
        "aarch64-pc-windows-msvc",
        "i686-pc-windows-msvc",
      ];
      const isWindows = arch?.endsWith("-pc-windows-msvc");

      if (
        !tag ||
        !/^create-tauri-app-v\d+\.\d+\.\d+$/.test(tag) ||
        !supportedArchitectures.includes(arch) ||
        ext !== (isWindows ? ".exe" : "")
      ) {
        return new Response("Invalid tag, architecture, or extension", {
          status: 400,
        });
      }

      const res = await fetch(
        `https://github.com/tauri-apps/create-tauri-app/releases/download/${tag}/create-tauri-app-${arch}${ext}`,
      );

      return new Response(await res.arrayBuffer(), {
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-disposition": `attachment; filename=create-taui-app${searchParams.get(
            "ext",
          )}`,
        },
      });
    }

    return env.ASSETS.fetch(new URL("/index.html", request.url));
  },
};
