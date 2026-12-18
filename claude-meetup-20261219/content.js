// 2026-12-19 Kagoshima | Claude Meetup LT「Claude Duetで3Dのプレゼンシステムを作ってみた」（約5分）の中身と設定。
// 表示の仕組みは ../xr-kaigi-20261202/ のもの（各 html の <base>）。このフォルダにあるのは中身だけ。
// 文言はAIが作らない。正は台本のDoc（https://claude.ai/artifact/S3C3WiS21uy2mx1hMJsFHa、12/17 rev107 の今の本文）。
// 新しい03（c03）は台本で承認待ちの提案。仮の文として scenes の自己紹介の次に入れてある。採否が決まったら差し替える。
// 終わりのQRの XR Meetup Kagoshima はリンク先が決まってから足す。ハッシュタグの行（Docでは「感想は #… で」）は当日のハッシュタグが決まるまで画面から外してある。
// placeIds：場所の番号（engine/src/owcm*.js で作る。60 番台）。
window.DECK = {
 "title": "Claude Duetで3Dのプレゼンシステムを作ってみた",
 "event": "Kagoshima | Claude Meetup",
 "ns": "cm1219",
 "hashtags": [],
 "textLevels": {
  "大": 1,
  "中": 0.6,
  "小": 0.5
 },
 "fillLayout": true,
 "standKeep": 0.78,
 "noIndent": true,
 "talkMinutes": 5,
 "publicUrl": "https://abricheese.github.io/talks/claude-meetup-20261219/",
 "archiveAt": "2026-12-19T17:00:00+09:00",
 "cutBefore": [
  "XREAL AURA"
 ],
 "keepWords": [
  "中身3割、",
  "3D空間7割！",
  "枠が足りず",
  "Maxプランに変更",
  "スライドの作り方",
  "Claude Duet",
  "XREAL AURA",
  "XR Kaigi 2026",
  "XR Meetup Kagoshima",
  "Claude Meetup",
  "Claude Workshop",
  "Maxプラン",
  "Obsidian",
  "VRChat",
  "Mr.インクレディブル",
  "クロマキー合成",
  "あぶりチーズサーモン",
  "スマートグラス",
  "3Dスキャン",
  "Unreal Engine"
 ],
 "pageQrPages": [
  0,
  1
 ],
 "qrTarget": "post",
 "ntfy": "",
 "presenterKeyHash": "",
 "feedEndpoint": "/api/x?talk=cm1219",
 "xSampleWhenDown": false,
 "postFull": "",
 "loopSteps": [],
 "scenes": [
  {
   "id": "p01",
   "title": "Claude Duetで3Dのプレゼンシステムを作ってみた",
   "screen": [
    "【小】あぶち（@abricheese）"
   ],
   "photos": [],
   "talk": [
    "Claude Duetで、3Dのプレゼンシステムを作ってみた話をします。"
   ],
   "kind": "cover",
   "coverLines": [
    "Claude Duetで3Dのプレゼンシステムを作ってみた"
   ]
  },
  {
   "id": "c02",
   "title": "自己紹介",
   "screen": [
    "【大】あぶち（@abricheese）",
    "【中】XR Meetup Kagoshima 共同代表",
    "【中】ノンゲームXRエンジニア（Unreal Engine）＠鹿児島",
    "【小】好き：あぶりチーズサーモン、スマートグラス、XRコンテンツ制作、3Dスキャン、登山"
   ],
   "photos": [{"src": "img/self-intro-hike.jpg", "ar": 1.778, "keep": [0.04, 0.2, 0.96, 0.95]}, {"src": "img/abricheese-icon.png", "ar": 1, "keep": [0.04, 0.12, 0.98, 0.94]}],
   "talk": [
    "あぶちです。鹿児島でノンゲームのXRエンジニアをしていて、XR Meetup Kagoshimaというコミュニティの共同代表をしています。最近は、スマートグラスとAIで登山を楽しくするのにハマっています。"
   ]
  },
  {
   "id": "c03",
   "title": "MeetupきっかけでClaude沼へ",
   "screen": [
    "【大】MeetupきっかけでClaude沼へ",
    "【中】10/31 Claude Meetup：LTで登壇",
    "【中】11/21 Claude Workshop：枠が足りずMaxプランに変更",
    "【中】今：Claude Duet中心で使いまくり"
   ],
   "photos": [],
   "talk": [
    "Claudeを使い始めたのは、10月31日の最初のClaude MeetupでLTがしたかったからです。次の11月21日のClaude Workshopでは、使える枠が足りなくなって、Maxプランに切り替えました。今は、Claude Duetを中心に触りまくっています。Claude Duetは、話題ごとのチャンネルでClaudeに作業を頼めるアプリです。今回は、そのClaude Duetで3Dのプレゼンを作ったので、紹介します！"
   ]
  },
  {
   "id": "c04",
   "title": "XREAL AURAで登壇！！",
   "screen": [
    "【大】XREAL AURAで登壇！！",
    "【中】XR業界国内最大級のカンファレンス XR Kaigi 2026",
    "【中】スライドは1つにつながった3D空間",
    "【小】ページ送りはAURAの中から"
   ],
   "photos": [],
   "talk": [
    "12月2日のXR業界国内最大級のカンファレンス、XR Kaigi 2026で、メガネ型のXREAL AURAをかけて登壇しました。スライドは1枚の板じゃなくて、1つにつながった3D空間です。今日もかけています。今映っているのが、私に見えている様子です。ページ送りもこっちからできます。（ミラーリングで実演）"
   ]
  },
  {
   "id": "c05",
   "title": "全てClaude Duetで制作！！",
   "screen": [
    "【大】全てClaude Duetで制作！！",
    "【中】中身と見た目でチャンネルを分けた",
    "【小】スライド作成：構成の話",
    "【小】htmlプレゼン：見た目の話"
   ],
   "photos": [],
   "talk": [
    "このシステムは、全部Claude Duetで作りました。Claude Duetは、話題ごとのチャンネルでClaudeに作業を頼めるアプリです。チャンネルは、中身と見た目で分けました。構成や台本を考えるチャンネルと、見た目や投影の仕組みを作るチャンネルです。分けておくと、話が混ざりません。"
   ]
  },
  {
   "id": "c06",
   "title": "台本のDocを正にした",
   "screen": [
    "【大】台本のDocを正にした",
    "【中】セリフと画面の文字をテキストで固める",
    "【小】文字の大きさも大・中・小で書いておく",
    "【中】Docを直したら、見た目に毎回反映"
   ],
   "photos": [],
   "talk": [
    "中身は、見た目と切り離してテキストで固めました。台本のDocにセリフと画面の文字を書いて、文字の大きさも大・中・小で書いておきます。見た目はこのDocのとおりに作ってもらって、Docを直したら、毎回聞かずに反映される形にしました。"
   ]
  },
  {
   "id": "c07",
   "title": "例えで伝えた",
   "screen": [
    "【大】例えで伝えた",
    "【小】1枚の板じゃなく、VRChatのワールドみたいな1つの空間",
    "【小】Mr.インクレディブルのエンディングの3D版",
    "【小】天気予報のクロマキー合成"
   ],
   "photos": [],
   "talk": [
    "見た目は、例えで伝えました。最初に頼んだのは、VRChatのワールドみたいな1つの空間にしたい、ということでした。ほかにも、Mr.インクレディブルのエンディングの3D版とか、天気予報のクロマキー合成とか、みんなが知っているものに例えました。細かく言葉で説明するより、イメージが伝わりやすいです。"
   ]
  },
  {
   "id": "c08",
   "title": "指摘はObsidianに残した",
   "screen": [
    "【大】指摘はObsidianに残した",
    "【中】次に作るときに読ませる",
    "【中】決まった作り方はスキルに"
   ],
   "photos": [],
   "talk": [
    "AIの書いた文や作った見た目が違うときは、どこが違うかをメモアプリのObsidianに残して、次に作るときに読ませます。作り方が決まってきたら、スキルにまとめました。新しい会話のClaudeでも、前と同じ前提で作れるので、同じ指摘を何度もしなくて済みます。"
   ]
  },
  {
   "id": "c09",
   "title": "話の中身3割、3D空間7割！",
   "screen": [
    "【大】話の中身3割、3D空間7割！",
    "【中】手間は普通のプレゼンの3倍以上",
    "【小】3Dでやる意味がないと、ただうるさい画面になる"
   ],
   "photos": [],
   "talk": [
    "ただ、3Dのプレゼンはかなり手間がかかりました。労力の割合は、話の中身を作るのが3割、3D空間を作るのが7割くらいの感覚です。単純に計算すると、普通のプレゼンの3倍以上になります。それに、3Dでやる意味を見出さないと、ただアニメーションするだけのうるさい画面になって、発表者の自己満足で終わってしまいます。XR Kaigiは、XRのカンファレンスだったので面白かったんですが、毎回やるかというと微妙です。なので、万人にはおすすめしません。やりたい人は、やってみると面白いです！"
   ]
  },
  {
   "id": "c10",
   "title": "Claude Duetでのスライドの作り方",
   "screen": [
    "【大】Claude Duetでのスライドの作り方",
    "【中】中身のチャンネル：セリフ付きの台本をDocで作る",
    "【中】見た目のチャンネル：Docを渡して、例えで伝える",
    "【中】指摘：Obsidianに残して、次も読ませる"
   ],
   "photos": [],
   "talk": [
    "というわけで、3Dじゃなくても使える作り方は、この3つです。まず、中身のチャンネルで、セリフ付きの台本をDocに作ってもらいます。見た目のチャンネルにはそのDocを渡して、イメージは例えで伝えるのがおすすめです。違うところは、Obsidianに残して次に作るときに読ませます。まずは普通のスライドから試してみてください！！"
   ]
  },
  {
   "id": "c11",
   "title": "ご清聴ありがとうございました",
   "screen": [
    "【大】ご清聴ありがとうございました",
    "【小】あぶち（@abricheese）"
   ],
   "photos": [
    {
     "src": "qr:@public",
     "ar": 1,
     "keep": [
      0,
      0,
      1,
      1
     ],
     "label": "本日の登壇資料"
    }
   ],
   "talk": [
    "今日の感想は、ぜひXに書いてください。ご清聴ありがとうございました。"
   ]
  }
 ],
 "scenesPending": []
};
window.DECK.scenesAll = window.DECK.scenes;
window.DECK.placeIds = [0,61,62,63,64,65,66,67,68,69,70];      // 61 山道（自己紹介）・62 新03・63 XR Kaigiに似た舞台 … 70 会場の看板
window.DECK.pageNumbers = true;   // 12/18 本人：作っている間はページ番号を出す（投影画面で N キーで出し入れ）
window.DECK.auraBlank = [];
window.DECK.noUiWob = true;
