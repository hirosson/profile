// RAW DANCE (1st EP) リリース設定
// ストアURLが決まったら url に入れるだけでOK。空文字のストアはボタンが表示されない。
// presave は配信前に表示される「Pre-save」リンク（任意・空なら非表示）。

module.exports = {
  // 2026-12-25 00:00 JST（この時刻を過ぎると自動で OUT NOW 表示に切り替わる）
  releaseAt: '2026-12-25T00:00:00+09:00',
  presave: '',
  stores: [
    { name: 'Spotify', url: '' },
    { name: 'Apple Music', url: '' },
    { name: 'YouTube Music', url: '' },
    { name: 'Amazon Music', url: '' },
    { name: 'iTunes', url: '' },
  ],
};
