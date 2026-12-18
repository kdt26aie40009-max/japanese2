/**
 * 機能の一覧。
 * enabled: false の機能は画面に出さず、設定画面の「今後追加する予定の機能」に名前だけ表示する。
 * 名前は i18n の 'feature.<id>'。追加するときの手順は docs/PLAN.md を参照。
 */
IJC.registerData('features', [
  { id: 'levels', enabled: true },
  { id: 'quiz', enabled: true },
  { id: 'talk-scripted', enabled: true },
  { id: 'words', enabled: true },
  { id: 'easy-dictionary', enabled: true },
  { id: 'culture', enabled: true },
  { id: 'net-culture', enabled: true },
  { id: 'tourism', enabled: true },
  { id: 'town-3d', enabled: true },
  { id: 'record', enabled: true },
  { id: 'i18n', enabled: true },
  { id: 'coins', enabled: true },
  { id: 'plans', enabled: true },
  { id: 'shop', enabled: true },

  { id: 'jlpt-mock', enabled: false },
  { id: 'culture-photos', enabled: false },
  { id: 'coin-purchase', enabled: false },
  { id: 'ai-chat', enabled: false },
  { id: 'ai-pronunciation', enabled: false },
  { id: 'ai-correction', enabled: false },
  { id: 'board', enabled: false },
  { id: 'push', enabled: false }
]);
