/*
  講義ポータルに載せる内容の一覧
  ------------------------------------------------------------
  ここに書き足すだけで、トップページに表示されます（index.html は触らなくてよい）。

  ■ 教材（courses）… 上の大きなカード
    id      : 半角の名前（gt108 など）
    title   : 教材の名前
    subject : 分野（ステッカーに出る短い語）
    url     : 教材のアドレス
    plan    : 構成（例「14週 × 8ステップ」）
    who     : 対象
    desc    : 説明（1〜2文）
    color   : カードの色 cobalt / coral / yellow / green
    art     : 絵柄 matrix（利得表） / code（Rの画面） / shop（お店） / none

  ■ 課題・資料（items）… 下の一覧
    kind   : "課題" / "資料" / "お知らせ"
    title  : 名前
    course : 科目名（例「安藤ゼミ」「労働経済論」）。絞り込みの選択肢になる
    date   : 掲載日 "YYYY-MM-DD"
    due    : 締切 "YYYY-MM-DD"（課題だけ。なければ省く）
    url    : リンク先（なければ省く）
    desc   : 説明（なければ省く）

  例：
    { kind: "課題", title: "第3回 利得表をつくる", course: "安藤ゼミ",
      date: "2027-04-20", due: "2027-04-27",
      url: "https://munetomoando.github.io/gt108/", desc: "ステップ17〜24を終えておく" },
*/

window.PORTAL = {
  courses: [
    {
      id: "gt108",
      title: "読み合いの108ステップ",
      subject: "ゲーム理論",
      url: "https://munetomoando.github.io/gt108/",
      plan: "14週 × 8ステップ",
      who: "学部ゼミの2・3年生",
      desc: "値下げ、採用、出店、入札など、企業や働く人が実際に直面する場面で先に判断し、あとで考え方の名前を知る。",
      color: "cobalt",
      art: "matrix"
    },
    {
      id: "da108",
      title: "Rデータ分析 108ステップ",
      subject: "データ分析（R）",
      url: "https://munetomoando.github.io/da108/",
      plan: "4段階 × 3部 × 9ステップ",
      who: "Rを使ったことがない経済学部生",
      desc: "ブラウザだけでRを動かしながら、卒業論文や仕事で使えるデータ分析を段階を追って身につける。",
      color: "yellow",
      art: "code"
    },
    {
      id: "ida108",
      title: "データ分析入門 108ステップ",
      subject: "データ分析入門",
      url: "https://munetomoando.github.io/ida108/",
      plan: "14回 × 8ステップ",
      who: "Rもプログラミングも初めての学生",
      desc: "架空のコンビニチェーン「Open24H」の新入社員として、部署ごとの課題をデータで解き、最後に経営会議へ提案する。",
      color: "coral",
      art: "shop"
    }
  ],

  items: [
    // ここに課題・資料・お知らせを書き足す（上の「例」を参照）
  ]
};
