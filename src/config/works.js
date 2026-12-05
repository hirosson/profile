// Design Works
// 画像を src/image/works/ に置いて、ここに1行足すだけでグリッドに追加される。
// 画像は横幅 800px 前後の webp 推奨（例: cwebp -q 72 in.png -o src/image/works/xxx.webp）。
// width / height は元画像のサイズ（縦横比に使う。レイアウトのガタつき防止）。
// href を入れると画像がそのリンク（Instagram の投稿など）になる。

var IKB527 = 'https://www.instagram.com/p/DJDh3y_TEP1/';

module.exports = [
  { src: '/image/works/raw-dance-poster.webp', title: 'RAW DANCE — Release Poster', width: 800, height: 1000 },
  { src: '/image/raw-dance-jacket-720.webp', title: 'RAW DANCE — EP Jacket', width: 720, height: 720 },
  { src: '/image/works/ikb527-01.webp', title: 'IKB527 — Bandana design (1/4)', width: 640, height: 427, href: IKB527 },
  { src: '/image/works/ikb527-02.webp', title: 'IKB527 — Bandana design (2/4)', width: 800, height: 533, href: IKB527 },
  { src: '/image/works/ikb527-03.webp', title: 'IKB527 — Bandana design (3/4)', width: 800, height: 533, href: IKB527 },
  { src: '/image/works/ikb527-04.webp', title: 'IKB527 — Bandana design (4/4)', width: 800, height: 533, href: IKB527 },
];
