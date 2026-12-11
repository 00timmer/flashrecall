// FlashRecall 的 AI 助手：贴一段文字自动做成闪卡（共用组件见 ai.js）
(function () {
  var W = function () { return window.AIWidget; };
  window.AI_APP = {
    app: 'flashrecall', title: '闪卡助手', bottom: 84,
    placeholder: '贴一段文字（60 字以上）自动做成闪卡，或者直接提问',
    chips: [
      { label: '怎么用', q: '这个助手能帮我做什么？用两三句话说明。' },
      { label: '帮我记住难卡', q: '看看我的牌组，给几个帮助记忆的口诀或联想。' }
    ],
    context: function () {
      try { return '我的牌组：\n' + FR.decks().map(function (d) { return '- ' + d.name + '（' + d.n + ' 张）：' + d.sample.join('；'); }).join('\n'); } catch (e) { return ''; }
    },
    handle: function (q) {
      if (q.length < 60 || !window.FR) return null;
      return W().ask('cards', q).then(function (a) {
        var cards = W().parseJSON(a); if (!Array.isArray(cards)) cards = [cards];
        var name = 'AI · ' + q.replace(/\s+/g, ' ').slice(0, 14) + '…';
        var n = FR.addDeck(name, cards);
        if (!n) return '这段文字没做出卡片，换一段试试。';
        return '已新建牌组「' + W().esc(name) + '」，共 ' + n + ' 张卡：<br>' + cards.slice(0, 5).map(function (c) { return '• ' + W().esc(c.q) + ' → ' + W().esc(c.a); }).join('<br>') + (n > 5 ? '<br>……' : '');
      });
    }
  };
})();
