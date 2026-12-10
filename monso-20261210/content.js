// 2026-12-10 エンジニア立ち飲み屋 もんそ「XR Kaigi 2026参加レポート」（約10分・17ページ）の中身と設定。
// 表示の仕組み（build・img・models・scans・vendor）は ../xr-kaigi-20261202/ のものをそのまま使う（各 html の <base>）。このフォルダにあるのは中身だけ。
// 文言はAIが作らない。本人が決めた文をそのまま使う。書き方は ../xr-kaigi-20261202/content.js の先頭を参照。
// 02 自己紹介・03 X投稿お願いします・17 おわり は XR Kaigi の同じページをそのまま使う（id も同じ）。
window.DECK = {
  title: "XR Kaigi 2026参加レポート",
  event: "エンジニア立ち飲み屋 もんそ",
  ns: "monso",   // ページ位置の記憶と Mac の中の同期を、XR Kaigi のページと分ける
  hashtags: ["立ち飲み屋もんそ"],
  textLevels: { "大": 1, "中": 0.6, "小": 0.4 },
  talkMinutes: 10,
  publicUrl: "https://abricheese.github.io/talks/monso-20261210/",
  archiveAt: "2026-12-10T21:00:00+09:00",   // これを過ぎたら、参加者ページは登壇者に合わせずに自由にめくれる
  keepWords: ["名探偵コナン", "ワールドトリガー", "あぶりチーズサーモン", "スマートグラス", "3Dスキャン", "XR Kaigi", "ELF-MN1", "ELF-SR2", "XREAL AURA", "Claude Duet", "ミスターインクレディブル", "エンディング", "クロマキー合成", "オフィシャルパートナー", "カンファレンス", "コミュニティ", "ハードウェア部門", "AIエージェント", "htmlプレゼン", "X API", "音声入力", "台本Doc", "チャンネル", "どう使うか", "2025 AWARD受賞", "2026 オフィシャルパートナー", "2024 出展", "やらなくても使える", "3Dまで"],
  pageQrPages: [0, 1],
  qrTarget: "post",
  ntfy: "https://ntfy.sh/abchee-monso-4k8wq2z",
  presenterKeyHash: "",
  feedEndpoint: "/api/x?talk=monso",   // Mac の wired.mjs が「#立ち飲み屋もんそ -is:retweet」で探す（環境変数は要らない）
  xSampleWhenDown: false,
  postText: "",   // 03 のQRで開く投稿画面はハッシュタグだけ
  xpostImage: "../monso-20261210/x-post-compose.png",
  loopSteps: [{ id: "exp", label: "体験する" }, { id: "make", label: "学んで作る" }, { id: "show", label: "展示する" }],
  scenes: [
    { id: "p01", kind: "cover", title: "XR Kaigi 2026参加レポート", coverLines: ["XR Kaigi 2026", "参加レポート"], screen: ["【小】あぶち"], photos: [], talk: [] },
    {
      id: "p02", title: "自己紹介",
      screen: ["【大】あぶち（@abricheese）", "【中】XR Meetup Kagoshima 共同代表", "【中】ノンゲームXRエンジニア（Unreal Engine）＠鹿児島", "【小】鹿児島出身 → 大学で東京 → 就職でUターン → 趣味で始めたXRが仕事に", "【小】好き：あぶりチーズサーモン、スマートグラス、XRコンテンツ制作、3Dスキャン、登山、名探偵コナン、ワールドトリガー"],
      photos: [{ src: "img/abricheese-icon.png", ar: 1, keep: [0.04, 0.12, 0.98, 0.94] }, { src: "img/self-intro-hike.jpg", ar: 1.778, keep: [0.04, 0.28, 0.5, 0.95], place: "bottom" }, { src: "img/xrm-logo.jpg", ar: 1, keep: [0.04, 0.04, 0.96, 0.96] }],
      talk: [],
    },
    { id: "p02x", kind: "xpost", title: "X投稿お願いします", screen: ["【大】（見出し）"], photos: [], talk: [] },
    {
      id: "m04", title: "XR Kaigi",
      screen: ["【大】（見出し）", "【中】“バーチャル”がテーマの国内最大級のカンファレンス", "【小】2026年11月30日〜12月2日、竹芝", "【小】XR Meetup Kagoshima：2024 出展 → 2025 AWARD受賞 → 2026 オフィシャルパートナー"],
      photos: [], talk: [],
    },
    // 写真：XR Kaigi 2026 の会場の様子。届いたら photos に { src: "../monso-20261210/venue.jpg", ar: 横÷縦, keep: [0,0,1,1] } を入れる（それまでは何も出さない）
    { id: "m05", title: "今年の会場", screen: ["【大】（見出し）"], photos: [], talk: [] },
    {
      id: "m06", title: "ELF-MN1",
      screen: ["【大】（見出し）", "【中】期待通り高性能！", "【小】ELF-SR2より画素の密度アップ", "【小】値段は約10分の1", "【小】XR Kaigi AWARD 2026 ハードウェア部門"],
      photos: [], talk: [],
    },
    // 写真：手持ちのAURA。届いたら photos に入れる（それまでは何も出さない）
    { id: "m07", title: "XREAL AURA", screen: ["【大】（見出し）", "【小】XR Kaigi AWARD 2026 ハードウェア部門"], photos: [], talk: [] },
    {
      id: "m08", title: "鹿児島からの登壇",
      screen: ["【大】（見出し）", "【中】展示しながらつくるスマートグラス体験 〜AIエージェントとの共創実践〜", "【小】鮫島 歩", "【中】生徒と先生はAIをどう使うか―XR制作と企業連携の現場から", "【小】中村 太悟"],
      photos: [], talk: [],
    },
    // QR：posfie のまとめ。公開されたら photos に { src: "qr:（posfieのURL）", ar: 1, keep: [0, 0, 1, 1] } を入れる（それまでは何も出さない）
    { id: "m09", title: "ポストまとめ", screen: ["【大】（見出し）", "【中】XR Kaigi 2026のXR Meetup Kagoshima関連まとめ"], photos: [], talk: [] },
    { id: "m10", title: "地方も企業も ‐XRコミュニティを続ける工夫と生まれた変化‐", screen: ["【大】（見出し）", "【小】あぶち・中村匠"], photos: [], talk: [] },
    {
      // 図：学びと体験のループ（XR Kaigi の同じ図を絵にしたもの）
      id: "m11", title: "続けるために大事にしている3つ",
      screen: ["【大】（見出し）", "【中】自分が楽しむ", "【中】好きなことに熱狂する", "【中】仲間を増やして支えてもらう"],
      photos: [{ src: "../monso-20261210/loop.png", ar: 1.135, keep: [0, 0, 1, 1] }], talk: [],
    },
    // 動画：AURAの視界。届いたらこのフォルダに置いて、下の videoHere の行の頭の // を外し、ファイル名と ar（横÷縦）を合わせる（それまでは何も出さない）。音は出さず、くり返し再生
    { id: "m12", title: "XREAL AURAで登壇", titleOneLine: 0.55, screen: ["【大】（見出し）"], talk: [],   // titleOneLine：狭い画面で「登壇」だけ2行目に落ちないよう、少し小さくしてでも1行に
      // photos: [{ src: "../monso-20261210/aura-view.mp4", ar: 16 / 9, keep: [0, 0, 1, 1] }],   // videoHere
      photos: [],
    },
    {
      id: "m13", title: "全部Claude Duet",
      screen: ["【大】（見出し）", "【中】中身と表示でチャンネルを分ける", "【小】スライド作成：話す内容を台本Docに", "【小】htmlプレゼン：表示の仕組み", "【小】約6日、コードはほぼ書かず音声入力で指示"],
      photos: [], talk: [],
    },
    {
      id: "m14", title: "例えで伝える",
      screen: ["【大】（見出し）", "【中】ミスターインクレディブルのエンディングの3D版", "【中】天気予報のクロマキー合成", "【大】文言は自分で", "【小】過去の登壇資料を読ませて温度感を合わせた"],
      photos: [], talk: [],
    },
    {
      id: "m15", title: "X投稿を増やす仕組み",
      screen: ["【大】（見出し）", "【中】QRで投稿画面", "【中】今のページを画像付きで投稿", "【中】ポストを画面に流す", "【小】X API → Mac → 画面とAURA"],
      photos: [], talk: [],
    },
    { id: "m16", title: "3Dまでやらなくても使える", screen: ["【大】（見出し）", "【中】中身と表示でチャンネルを分ける"], photos: [], talk: [] },
    {
      id: "p24", title: "おわり",
      screen: ["【大】ご清聴ありがとうございました", "【中】感想は #立ち飲み屋もんそ で", "【小】あぶち（@abricheese）"],
      photos: [{ src: "qr:@public", ar: 1, keep: [0, 0, 1, 1], label: "本日の登壇資料" }, { src: "qr:https://xrm-kagoshima.com/", ar: 1, keep: [0, 0, 1, 1], label: "XR Meetup Kagoshima" }],
      talk: [],
    },
  ],
};
// 背景の場所：XR Kaigi の世界のどの場所を各ページに使うか（oneworld.js の ORDER の何番目か）。
// 表紙・自己紹介は霧島の丘、03 は X投稿の場所、17 は XR Kaigi のおわりと同じ浜
window.DECK.scenesAll = window.DECK.scenes;
window.DECK.sceneIdx = [0, 1, 27, 2, 5, 19, 18, 10, 24, 21, 11, 22, 15, 16, 17, 25, 26];
