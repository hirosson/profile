// Design Works
// 画像を src/image/works/ に置いて、ここに1行足すだけでグリッドに追加される。
// 画像は横幅 800px 前後の webp 推奨（例: cwebp -q 72 in.png -o src/image/works/xxx.webp）。
// width / height は元画像のサイズ（縦横比に使う。レイアウトのガタつき防止）。
// href を入れると画像がそのリンク（Instagram の投稿など）になる。

var IKB527 = 'https://www.instagram.com/p/DJDh3y_TEP1/';

module.exports = [
  { src: '/image/works/ikb527.webp', title: 'IKB527 — Bandana design', width: 800, height: 533, href: IKB527 },
];
