/**
 * アイテムショップの商品。見た目を変えるだけのアイテムで、学習の有利・不利には関係しない。
 * - 名前：i18n の 'shop.item.<id>'、説明：'shop.desc.<type>'
 * - price：必要なコイン
 * - preview：一覧に出す見本（絵文字 or CSS の背景）
 * - value：装備したときに使う値（背景の CSS・テーマ名・カードの種類など）
 */
IJC.registerData('shop', {
  types: [
    { id: 'background', icon: '🖼️' },   // プロフィール背景
    { id: 'icon', icon: '🙂' },         // プロフィールアイコン
    { id: 'title', icon: '🎖️' },        // 称号
    { id: 'theme', icon: '🎨' },        // 学習画面のテーマ
    { id: 'card', icon: '🃏' },         // 単語帳のカードデザイン
    { id: 'badge', icon: '✨' },        // 特別なバッジ（プロフィールに飾る）
    { id: 'scene', icon: '🏞️' }         // 画面の背景（タイトル・3D 旅行タイトル・ホームに個別に設定）
  ],
  items: [
    { id: 'bg-sakura', type: 'background', price: 30, preview: '🌸', value: 'linear-gradient(135deg, #ffe4ec, #ffc9d6)' },
    { id: 'bg-matcha', type: 'background', price: 30, preview: '🍵', value: 'linear-gradient(135deg, #eef6e2, #c9e4b4)' },
    { id: 'bg-sea', type: 'background', price: 30, preview: '🌊', value: 'linear-gradient(135deg, #e2f3fc, #b4dcf3)' },
    { id: 'bg-sunset', type: 'background', price: 50, preview: '🌇', value: 'linear-gradient(135deg, #ffe7c9, #ffc1a6 55%, #f4a7bb)' },
    { id: 'bg-fuji', type: 'background', price: 80, preview: '🗻', value: 'linear-gradient(180deg, #cfe6ff 0%, #eef6ff 55%, #ffffff 100%)' },

    { id: 'icon-cat', type: 'icon', price: 20, preview: '🐱', value: '🐱' },
    { id: 'icon-fox', type: 'icon', price: 20, preview: '🦊', value: '🦊' },
    { id: 'icon-panda', type: 'icon', price: 20, preview: '🐼', value: '🐼' },
    { id: 'icon-onigiri', type: 'icon', price: 20, preview: '🍙', value: '🍙' },
    { id: 'icon-koinobori', type: 'icon', price: 30, preview: '🎏', value: '🎏' },
    { id: 'icon-fuji', type: 'icon', price: 40, preview: '🗻', value: '🗻' },
    { id: 'icon-dragon', type: 'icon', price: 60, preview: '🐉', value: '🐉' },

    { id: 'title-traveler', type: 'title', price: 50, preview: '🧳', value: '' },
    { id: 'title-owl', type: 'title', price: 40, preview: '🦉', value: '' },
    { id: 'title-kanji', type: 'title', price: 60, preview: '🔍', value: '' },

    { id: 'theme-sakura', type: 'theme', price: 60, preview: '🌸', value: 'sakura' },
    { id: 'theme-matcha', type: 'theme', price: 60, preview: '🍵', value: 'matcha' },
    { id: 'theme-ocean', type: 'theme', price: 60, preview: '🌊', value: 'ocean' },
    { id: 'theme-fuji', type: 'theme', price: 60, preview: '🍇', value: 'fuji' },

    { id: 'card-washi', type: 'card', price: 40, preview: '📜', value: 'washi' },
    { id: 'card-sakura', type: 'card', price: 40, preview: '🌸', value: 'sakura' },
    { id: 'card-ink', type: 'card', price: 60, preview: '🖌️', value: 'ink' },

    { id: 'badge-furin', type: 'badge', price: 30, preview: '🎐', value: '🎐' },
    { id: 'badge-chochin', type: 'badge', price: 40, preview: '🏮', value: '🏮' },
    { id: 'badge-hanabi', type: 'badge', price: 50, preview: '🎆', value: '🎆' },

    // 画面の背景：一度交換すれば、3 か所（js/core/shop.js の SCENE_SLOTS）へ何度でも無料で設定できる
    { id: 'scene-sakura-namiki', type: 'scene', price: 500, preview: '🌸', value: 'icons/scenes/sakura-namiki.svg' },
    { id: 'scene-natsu-hanabi', type: 'scene', price: 500, preview: '🎆', value: 'icons/scenes/natsu-hanabi.svg' },
    { id: 'scene-kyoto-momiji', type: 'scene', price: 500, preview: '🍁', value: 'icons/scenes/kyoto-momiji.svg' },
    { id: 'scene-yukigeshiki', type: 'scene', price: 500, preview: '❄️', value: 'icons/scenes/yukigeshiki.svg' },
    { id: 'scene-hoshizora-fuji', type: 'scene', price: 500, preview: '🗻', value: 'icons/scenes/hoshizora-fuji.svg' },
    { id: 'scene-washitsu-teien', type: 'scene', price: 500, preview: '🍵', value: 'icons/scenes/washitsu-teien.svg' }
  ]
});
