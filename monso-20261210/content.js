// 2026-12-10 エンジニア立ち飲み屋 もんそ「XR Kaigi 2026参加レポート」（約10分・18ページ）の中身と設定。
// 表示の仕組み（build・img・models・scans・vendor）は ../xr-kaigi-20261202/ のものをそのまま使う（各 html の <base>）。このフォルダにあるのは中身だけ。
// 文言はAIが作らない。本人が決めた文をそのまま使う。書き方は ../xr-kaigi-20261202/content.js の先頭を参照。
// 02 自己紹介・03 X投稿お願いします・12 続けるために大事にしている3つ・18 おわり は XR Kaigi の同じページを使う（id も同じ）。
window.DECK = {
  title: "XR Kaigi 2026参加レポート",
  event: "エンジニア立ち飲み屋 もんそ",
  ns: "monso",   // ページ位置の記憶と Mac の中の同期を、XR Kaigi のページと分ける
  hashtags: ["立ち飲み屋もんそ"],
  textLevels: { "大": 1, "中": 0.6, "小": 0.4 },
  talkMinutes: 10,
  publicUrl: "https://abricheese.github.io/talks/monso-20261210/",
  archiveAt: "2026-12-10T21:00:00+09:00",   // これを過ぎたら、参加者ページは登壇者に合わせずに自由にめくれる
  cutBefore: ["XREAL AURA", "体験会を開催"],   // 見出しが狭い画面で語の途中で折れないよう、ここでは切れる
  keepWords: ["名探偵コナン", "ワールドトリガー", "あぶりチーズサーモン", "スマートグラス", "3Dスキャン", "盛り上がって", "XR Kaigi", "ELF-MN1", "ELF-SR2", "XREAL AURA", "Claude Duetで制作！！", "Mr.インクレディブル", "エンディング", "クロマキー合成", "オフィシャルパートナー", "カンファレンス", "コミュニティ", "ハードウェア部門", "AIエージェント", "htmlプレゼン", "X API", "Android XR", "Obsidian", "VRChat", "どう使うか", "2025 AWARD受賞", "2024から出展", "mirai JAPANNEXT PARK", "Takumi-san@3Dcamera", "XGRIDS", "もくもく会", "ハッシュタグ入り", "声かけてください", "体験会を開催！", "注目デバイス①", "注目デバイス②", "11:00〜18:00", "12月13日（日）の", "増やしたい！", "2026オフィシャルパートナー！", "Xのポストまとめ"],
  pageQrPages: [0, 1],
  qrTarget: "post",
  ntfy: "https://ntfy.sh/abchee-monso-4k8wq2z",
  presenterKeyHash: "",
  feedEndpoint: "/api/x?talk=monso",   // Mac の wired.mjs が「#立ち飲み屋もんそ -is:retweet」で探す（環境変数は要らない）
  xSampleWhenDown: false,
  postFull: "わいわい #立ち飲み屋もんそ",   // 03 のQRと参加者ページの「Xに投稿」で開く投稿画面に入る文（本人が決めた）
  xpostImage: "../monso-20261210/x-post-compose.png", xpostImageAr: 589 / 266,   // 本人のスクショ
  loopSteps: [{ id: "exp", label: "体験する" }, { id: "make", label: "学んで作る" }, { id: "show", label: "展示する" }],
  scenes: [
    { id: "p01", kind: "cover", title: "XR業界国内最大級のカンファレンスXR Kaigi 2026で登壇しました", coverLines: ["XR業界国内最大級のカンファレンス", "XR Kaigi 2026で登壇しました"], screen: ["【小】あぶち（@abricheese）"], photos: [], talk: [] },
    {
      id: "p02", title: "自己紹介",
      screen: ["【大】あぶち（@abricheese）", "【中】XR Meetup Kagoshima 共同代表", "【中】ノンゲームXRエンジニア（Unreal Engine）＠鹿児島", "【小】鹿児島出身 → 大学で東京 → 就職でUターン → 趣味で始めたXRが仕事に", "【小】好き：あぶりチーズサーモン、スマートグラス、XRコンテンツ制作、3Dスキャン、登山、名探偵コナン、ワールドトリガー"],
      photos: [{ src: "img/abricheese-icon.png", ar: 1, keep: [0.04, 0.12, 0.98, 0.94] }, { src: "img/self-intro-hike.jpg", ar: 1.778, keep: [0.04, 0.28, 0.5, 0.95], place: "bottom" }, { src: "img/xrm-logo.jpg", ar: 1, keep: [0.04, 0.04, 0.96, 0.96] }],
      talk: [],
    },
    { id: "p02x", kind: "xpost", title: "X投稿お願いします", screen: ["【大】（見出し）"], photos: [], talk: [] },
    {
      id: "m04", title: "XR Kaigi",
      screen: ["【大】（見出し）", "【中】“バーチャル”がテーマの国内最大級のカンファレンス", "【小】2026年11月30日〜12月2日、東京・浜松町", "【中】XR Meetup Kagoshimaは、2024から出展 → 2025 AWARD受賞 → 2026オフィシャルパートナー！"],
      photos: [], talk: [],
    },
    // 写真：XR Kaigi 2026 の会場の様子。届いたらこのフォルダに置いて photos に { src: "../monso-20261210/venue.jpg", ar: 横÷縦, keep: [0, 0, 1, 1] } を入れる（それまでは何も出さない）
    { id: "m05", title: "今年の会場", screen: ["【大】（見出し）", "【小】展示はあまり見れなかった…"], photos: [], talk: [] },
    {
      id: "m06", title: "注目デバイス①ELF-MN1",
      screen: ["【大】（見出し）", "【中】裸眼立体視ELFの新型を体験", "【中】期待通りの高性能", "【小】ELF-SR2より画素の密度が上がってる", "【小】値段は約10分の1", "【中】明日届く！楽しみ！！"],
      photos: [], talk: [],
    },
    // QR：申込みページ（connpass）。URL が決まったら photos に { src: "qr:（URL）", ar: 1, keep: [0, 0, 1, 1] } を入れる（それまでは何も出さない）
    {
      id: "m07", title: "早速ELF-MN1体験会を開催！", titleOneLine: 0.5,
      screen: ["【大】（見出し）", "【中】12月13日（日）のもくもく会にて", "【小】11:00〜18:00　mirai JAPANNEXT PARK"],
      photos: [], talk: [],
    },
    // 写真：手持ちのAURA。届いたら photos に入れる（それまでは何も出さない）
    {
      id: "m08", title: "注目デバイス②XREAL AURA", titleOneLine: 0.5,
      screen: ["【大】（見出し）", "【中】Android XRのスマートグラス", "【中】XR Kaigi AWARD 2026 ハードウェア部門受賞！", "【中】体験したい方は声かけてください！！"],
      photos: [], talk: [],
    },
    // 写真：鮫さんの登壇、大悟先生の登壇。届いたら photos にこの順で入れる（それまでは何も出さない）
    {
      id: "m09", title: "鹿児島からも登壇！", titleOneLine: 0.5,
      screen: ["【大】（見出し）", "【中】展示しながらつくるスマートグラス体験 〜AIエージェントとの共創実践〜", "【小】鮫島 歩", "【中】生徒と先生はAIをどう使うか―XR制作と企業連携の現場から", "【小】中村 太悟"],
      photos: [], talk: [],
    },
    // QR：posfie のまとめ。公開されたら photos に { src: "qr:（posfieのURL）", ar: 1, keep: [0, 0, 1, 1] } を入れる（それまでは何も出さない）
    { id: "m10", title: "Xのポストまとめ作った！", titleOneLine: 0.5, screen: ["【大】（見出し）", "【小】XR Meetup Kagoshima関連のポストを集めた"], photos: [], talk: [] },
    {
      id: "m11", title: "私の登壇",
      screen: ["【大】（見出し）", "【中】地方も企業も ‐XRコミュニティを続ける工夫と生まれた変化‐", "【小】XR Meetup Kagoshima 共同代表　あぶち", "【小】3Dカメラマン　Takumi-san@3Dcamera（中村匠）　元Unity、現XGRIDS", "【小】45分を2人で半分ずつ"],
      photos: [], talk: [],
    },
    // XR Kaigi の同じページ（3本の柱の広場）をそのまま
    {
      id: "p23r", title: "続けるために大事にしている3つ",
      screen: ["【中】（見出し）", "【大】自分がまず楽しむ → 【小】コミュニティは楽しいのおすそ分け", "【大】好きなことに熱狂する → 【小】熱狂した人を中心に、周りの正常な人も盛り上がる", "【大】仲間を増やす、支えてもらう → 【小】いろいろな場に顔を出す、自分にできないことは仲間の手を借りる"],
      photos: [], talk: [],
    },
    // デモ：今AURAで見えているものをミラーリングで見せる（発表者ページの「Auraミラー」＝ A キー。投影の上にかぶせて出る）。
    // 動画は予備：届いたらこのフォルダに置いて、下の videoHere の行の頭の // を外し、ファイル名と ar（横÷縦）を合わせる。音は出さず、くり返し再生。
    // ミラーがうまくいかないときは、もう一度 A でミラーを消すと、このページの動画が見える
    { id: "m13", title: "XREAL AURAで登壇！！", titleOneLine: 0.45, screen: ["【大】（見出し）"], talk: [],
      // photos: [{ src: "../monso-20261210/aura-view.mp4", ar: 16 / 9, keep: [0, 0, 1, 1] }],   // videoHere
      photos: [],
    },
    {
      id: "m14", title: "全てClaude Duetで制作！！", titleOneLine: 0.5,
      screen: ["【大】（見出し）", "【中】中身と見た目でチャンネルを分けた", "【小】スライド作成：構成の話", "【小】htmlプレゼン：見た目の話", "【中】台本のDocを正にした"],
      photos: [], talk: [],
    },
    {
      id: "m15", title: "AIへの伝え方",
      screen: ["【大】（見出し）", "【中】例えで伝える", "【小】1枚の板じゃなく、VRChatのワールドみたいな1つの空間", "【小】Mr.インクレディブルのエンディングの3D版", "【小】天気予報のクロマキー合成", "【中】指摘はObsidianに残して、次も読ませる"],
      photos: [], talk: [],
    },
    {
      id: "m16", title: "X投稿を増やしたい！", titleOneLine: 0.5,
      screen: ["【大】（見出し）", "【小】ネットにも盛り上がりや登壇の様子を伝えるべく", "【中】QRを読むとハッシュタグ入りの投稿画面", "【中】今のページを画像付きで投稿", "【中】ポストがスライドに流れてくる", "【小】X API → Mac → 画面とAURA"],
      photos: [], talk: [],
    },
    {
      id: "m17", title: "AIとスライドを作るコツ",
      screen: ["【大】（見出し）", "【中】中身と見た目は分ける", "【中】正しいものはDoc1つに", "【中】例えで伝える", "【中】指摘は残して、次も読ませる"],
      photos: [], talk: [],
    },
    {
      id: "p24", title: "おわり",
      screen: ["【大】ご清聴ありがとうございました", "【中】感想は #立ち飲み屋もんそ で", "【小】あぶち（@abricheese）"],
      photos: [{ src: "qr:@public", ar: 1, keep: [0, 0, 1, 1], label: "本日の登壇資料" }, { src: "qr:https://xrm-kagoshima.com/", ar: 1, keep: [0, 0, 1, 1], label: "XR Meetup Kagoshima" }],
      talk: [],
    },
  ],
};
// 背景の場所：XR Kaigi の世界のどの場所を各ページに使うか（oneworld.js の ORDER の何番目か）。
// 表紙・自己紹介は霧島の丘、03 は X投稿の場所、12 は3本の柱の広場、18 は XR Kaigi のおわりと同じ浜
window.DECK.scenesAll = window.DECK.scenes;
window.DECK.sceneIdx = [0, 1, 27, 4, 5, 12, 13, 14, 15, 16, 22, 23, 19, 20, 18, 17, 25, 26];
// 場所の番号（oneworld）。30〜40 は、もんそのために作った場所（src/owmonso.js）
window.DECK.auraBlank = [5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16];   // Aura の立体表示は前の版の背景なので、内容と合う背景がないページ（06〜11、13〜17）では背景を出さない
window.DECK.auraNear = { s: 1, sz: 1 };   // Aura の中から見た背景は、奥行きをつぶさず実寸の立体で
window.DECK.placeIds = [0, 1, 26, 4, 5, 30, 31, 32, 33, 34, 35, 3, 36, 37, 38, 39, 40, 24];
