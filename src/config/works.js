// Design Works（黒いカードで表示。カード全体が Instagram の投稿へのリンク）
// 追加するとき:
//   1. 画像を src/image/works/ に置く（800px 前後の webp 推奨: cwebp -q 74 in.png -o src/image/works/xxx.webp）
//   2. 下に1行足す。url は ?utm_... などのパラメータを付けない。上から順に表示。

module.exports = [
  { url: 'https://www.instagram.com/p/DJDh3y_TEP1/', image: '/image/works/ikb527.webp', title: 'IKB527 Towel' },
  { url: 'https://www.instagram.com/p/CqzopKLJWCa/', image: '/image/works/tkck-progress2.webp', title: 'TkCk — Progress II' },
];
