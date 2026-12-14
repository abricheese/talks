# XR Kaigi 2026 振り返り（Codex版）

共通エンジン d1ccb65692fcdfabe01a987116af4021ab8028b0 の変更ファイルと、この講演専用の3D空間を収録。共通ファイルは同一リポジトリの source-xr-kaigi ブランチにあります。

リポジトリを通常の深さで取得し、このディレクトリで下記を実行すると、親の build に書き出します。

```sh
git fetch origin source-xr-kaigi
tmp=$(mktemp -d)
git archive d1ccb65692fcdfabe01a987116af4021ab8028b0 engine/src engine/package.json engine/package-lock.json | tar -x -C "$tmp"
cp -Rn "$tmp/engine/." .
npm install
node build.mjs
```

- gallery.js に会場、route.js に28区間の経路と入れ子の画面、exhibits.js に各展示物、street.js に住宅街、products.js に写真を参考にした拡大展示模型があります。実寸のCADではありません。
- lighting.js は16ビット浮動小数点の環境マップとPMREMを使います。床で一度反射する拡散光の近似を含みます。対応しない機種では空と平行光・半球光を使います。
- finishes.js は床の濡れ、目地、木目、粗さと法線を生成します。
- 参加者は index.html、投影は projector.html。発表者とAURAは専用リンクを使用。鍵はリポジトリに含めません。ネットとUSBは署名付きで同期します。Macの中継は xr-kaigi-20261202/wired.mjs を共用します。
