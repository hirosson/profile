// RAW DANCE (1st EP) リリース設定
// ストアURLが決まったら url に入れるだけでOK。空文字のストアはボタンが表示されない。
// presave は配信前に表示される「Pre-save」リンク（任意・空なら非表示）。
// early: true のストア（Bandcamp）は先行配信日 releaseAt から「"Talk, talk, talk" OUT NOW ON BANDCAMP」の下にボタンを出す。全ストアは storesAt から OUT NOW 表示で出す。

module.exports = {
  // 2026-12-25 00:00 JST: Talk, talk, talk（1曲）を Bandcamp で先行配信（PRE-RELEASE IN カウントダウンの終点。過ぎると EP RELEASE IN カウントダウン + Bandcamp ボタンに切り替わる）
  releaseAt: '2026-12-25T00:00:00+09:00',
  // 2027-01-01 00:00 JST: EP RAW DANCE 全3曲を Bandcamp・各ストアで配信（EP RELEASE IN カウントダウンの終点。過ぎると全ストアの OUT NOW 表示に切り替わる）
  storesAt: '2027-01-01T00:00:00+09:00',
  presave: '',
  stores: [
    { name: 'Bandcamp', url: 'https://hirosson.bandcamp.com/album/raw-dance', early: true },
    { name: 'Spotify', url: 'https://open.spotify.com/album/5yNg7rqyb33NDl4qFmlLks' },
    { name: 'Apple Music', url: 'https://music.apple.com/jp/album/raw-dance-single/6848743134' },
    { name: 'YouTube Music', url: 'https://music.youtube.com/browse/MPREb_ikDbCLIXimL' },
    { name: 'Amazon Music', url: 'https://music.amazon.co.jp/albums/B0HWJR3T8L' },
    // iTunes Store も Apple Music と同じページから購入できる
    { name: 'iTunes', url: 'https://music.apple.com/jp/album/raw-dance-single/6848743134' },
  ],
};
