/** アイテムショップ：一覧・説明・必要コイン・購入確認・所持アイテム・装備 */
(function () {
  'use strict';

  const t = (k, v) => IJC.t(k, v);

  IJC.screens.shop = {
    nav: 'record',
    title: () => t('shop.title'),

    render(root) {
      const ui = IJC.ui;
      const Shop = IJC.Shop;
      let tab = 'all';

      function preview(item) {
        if (item.type === 'background') return `<span class="shop-art" style="background:${ui.esc(item.value)}">${ui.esc(item.preview)}</span>`;
        if (item.type === 'theme') return `<span class="shop-art theme-swatch" data-swatch="${ui.esc(item.value)}">${ui.esc(item.preview)}</span>`;
        if (item.type === 'card') return `<span class="shop-art"><span class="mini-card card-${ui.esc(item.value)}">あ</span></span>`;
        return `<span class="shop-art">${ui.esc(item.preview)}</span>`;
      }

      function itemCard(item) {
        const owned = Shop.owns(item.id);
        const equipped = owned && Shop.isEquipped(item);
        const enough = IJC.Coins.balance() >= item.price;
        let action;
        if (!owned) {
          action = `<button type="button" class="btn ${enough ? 'btn-primary' : 'btn-secondary'} btn-small" data-buy="${item.id}" ${enough ? '' : 'disabled'}>🪙 ${item.price}　${ui.esc(t('shop.buy'))}</button>`;
        } else if (equipped) {
          action = `<button type="button" class="btn btn-secondary btn-small" data-unequip="${item.type}">✓ ${ui.esc(t('shop.equipped'))}・${ui.esc(t('shop.unequip'))}</button>`;
        } else {
          action = `<button type="button" class="btn btn-primary btn-small" data-equip="${item.id}">${ui.esc(t('shop.equip'))}</button>`;
        }
        return `
          <div class="card shop-item ${owned ? 'owned' : ''}">
            ${preview(item)}
            <div class="shop-body">
              <strong>${ui.esc(t('shop.item.' + item.id))}</strong>
              <span class="small muted">${ui.esc(t('shop.desc.' + item.type))}</span>
              <span class="small">${owned ? `<span class="chip chip-ok">✓ ${ui.esc(t('shop.owned'))}</span>` : `🪙 ${item.price}`}</span>
              ${!owned && !enough ? `<span class="small muted">${ui.esc(t('shop.notEnough', { n: item.price - IJC.Coins.balance() }))}</span>` : ''}
              <div>${action}</div>
            </div>
          </div>`;
      }

      function draw() {
        const types = IJC.data.shop.types;
        const list = tab === 'owned' ? Shop.items().filter((x) => Shop.owns(x.id))
          : tab === 'all' ? Shop.items() : Shop.items(tab);
        root.innerHTML = `
          ${ui.head(t('shop.title'), '#/profile')}
          <div class="card row coin-bar">
            <span class="coin-big">🪙 ${IJC.Coins.balance()}</span>
            <span class="small muted grow">${ui.esc(t('shop.balanceNote', { e: IJC.Coins.earned(), p: IJC.Coins.purchased() }))}</span>
            <a class="btn btn-secondary btn-small" href="#/plans">🗓️ ${ui.esc(t('plans.title'))}</a>
          </div>
          <p class="small muted">${ui.esc(t('shop.lead'))}</p>
          <div class="tabs tabs-scroll" role="group" aria-label="${ui.esc(t('shop.types'))}">
            <button type="button" class="tab" data-tab="all" aria-pressed="${tab === 'all'}">${ui.esc(t('common.all'))}</button>
            ${types.map((ty) => `<button type="button" class="tab" data-tab="${ty.id}" aria-pressed="${tab === ty.id}">${ty.icon} ${ui.esc(t('shop.type.' + ty.id))}</button>`).join('')}
            <button type="button" class="tab" data-tab="owned" aria-pressed="${tab === 'owned'}">🎒 ${ui.esc(t('shop.ownedList'))}</button>
          </div>
          ${list.length ? `<div class="grid shop-grid">${list.map(itemCard).join('')}</div>`
            : `<div class="card empty"><span class="empty-icon" aria-hidden="true">🎒</span>${ui.esc(t('shop.noOwned'))}</div>`}`;

        root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab; draw(); }));
        root.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => {
          const item = Shop.item(b.dataset.buy);
          const msg = t('shop.confirm', { name: t('shop.item.' + item.id), n: item.price, left: IJC.Coins.balance() - item.price });
          if (!window.confirm(msg)) return;
          const r = Shop.buy(item.id, true);
          if (r.reason === 'save') return;
          if (r.ok) {
            ui.toast('🛍️ ' + t('shop.bought', { name: t('shop.item.' + item.id) }));
          } else {
            ui.toast(t(r.reason === 'coins' ? 'shop.notEnoughShort' : 'shop.owned'));
          }
          draw();
        }));
        root.querySelectorAll('[data-equip]').forEach((b) => b.addEventListener('click', () => {
          if (!Shop.equip(b.dataset.equip)) return;
          ui.toast('✓ ' + t('shop.equippedToast'));
          draw();
        }));
        root.querySelectorAll('[data-unequip]').forEach((b) => b.addEventListener('click', () => {
          if (!Shop.unequip(b.dataset.unequip)) return;
          draw();
        }));
      }
      draw();
    }
  };
})();
