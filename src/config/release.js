// RAW DANCE (1st EP) リリース設定
// ストアURLが決まったら url に入れるだけでOK。空文字のストアはボタンが表示されない。
// presave は配信前に表示される「Pre-save」リンク（任意・空なら非表示）。
// early: true のストア（Bandcamp）は先行配信日 releaseAt から「OUT NOW on Bandcamp」の下にボタンを出す。全ストアは storesAt から OUT NOW 表示で出す。

module.exports = {
  // 2026-12-25 00:00 JST: Bandcamp 先行配信（カウントダウンの終点。過ぎると「OUT NOW on Bandcamp」表示に切り替わる）
  releaseAt: '2026-12-25T00:00:00+09:00',
  // 2027-01-01 00:00 JST: 各ストアで配信開始（過ぎると全ストアの OUT NOW 表示に切り替わる）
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
