// Design Works
// 画像を src/image/works/ に置いて、ここに1行足すだけでグリッドに追加される。
// 画像は横幅 800px 前後の webp 推奨（例: cwebp -q 72 in.png -o src/image/works/xxx.webp）。
// width / height は元画像の縦横比（レイアウトのガタつき防止）。

module.exports = [
  {
    src: '/image/works/raw-dance-poster.webp',
    title: 'RAW DANCE — Release Poster',
    width: 800,
    height: 1000,
  },
  {
    src: '/image/raw-dance-jacket-720.webp',
    title: 'RAW DANCE — EP Jacket',
    width: 720,
    height: 720,
  },
];
