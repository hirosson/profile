// RAW DANCE (1st EP) リリース設定
// ストアURLが決まったら url に入れるだけでOK。空文字のストアはボタンが表示されない。
// presave は配信前に表示される「Pre-save」リンク（任意・空なら非表示）。
// early: true のストア（Bandcamp）は先行配信日 releaseAt からカウントダウン下にボタンを出す。全ストアは storesAt から OUT NOW 表示で出す。

module.exports = {
  // 2026-12-25 00:00 JST: Bandcamp 先行配信（過ぎるとカウントダウンの下に「BANDCAMP で先行配信中」を表示）
  releaseAt: '2026-12-25T00:00:00+09:00',
  // 2027-01-01 00:00 JST: 各ストアで配信開始（カウントダウンの終点。過ぎると OUT NOW 表示に切り替わる）
  storesAt: '2027-01-01T00:00:00+09:00',
  presave: '',
  stores: [
    { name: 'Bandcamp', url: '', early: true },
    { name: 'Spotify', url: '' },
    { name: 'Apple Music', url: '' },
    { name: 'YouTube Music', url: '' },
    { name: 'Amazon Music', url: '' },
    { name: 'iTunes', url: '' },
  ],
};
