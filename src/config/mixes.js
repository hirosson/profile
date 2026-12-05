// Mixes（ページ内で再生できるプレイヤー）
// mixcloud.mixes は上から順に表示。key は https://www.mixcloud.com/HIROSSON/xxxx/ の
// 「/HIROSSON/xxxx/」部分（?utm_... などのパラメータは付けない）。

module.exports = {
  soundcloud: {
    profile: 'https://soundcloud.com/hirosson',
  },
  mixcloud: {
    profile: 'https://www.mixcloud.com/HIROSSON/',
    mixes: [
      { key: '/HIROSSON/hirosson-house-26aug/', title: 'Unitive Dance [rough mix]' },
      { key: '/HIROSSON/hirosson-140-26aug/', title: 'Concrete Dance [rough mix]' },
    ],
  },
  youtube: {
    channel: 'https://www.youtube.com/channel/UCb1Zd6C1KgjyxvUFu5279lA',
  },
};
