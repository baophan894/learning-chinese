import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CITY_LESSONS, HANZI_VOCAB, SENTENCE_PUZZLES, wordsFor } from '../src/data/hanziData.ts';
import { SHOP_SHELF_ITEMS, orderLines, saleReward, shopInventory } from '../src/data/shelf.ts';
import { MENU_DISHES } from '../src/data/shopData.ts';

test('Each word is identifiable and its unaccented spelling matches the displayed pinyin', () => {
  for (const field of ['id', 'hanzi', 'meaning']) {
    assert.equal(new Set(HANZI_VOCAB.map(w=>w[field])).size,HANZI_VOCAB.length);
  }
  for (const w of HANZI_VOCAB) {
    assert.equal(w.pinyin.normalize('NFD').replace(/[^a-z]/g,''),w.pinyinPlain,w.hanzi);
    assert.ok(w.meaning && w.mnemonic);
  }
});

test('All five games have enough items in each pool, without mixing in theme words', () => {
  for (const level of [1,2,3,'all']) {
    const pool = wordsFor(level);
    assert.ok(pool.length >= 8 && pool.every(w=>level === 'all' || w.hsk === level));
    assert.ok(pool.some(w=>w.pinyinPlain.length >= 3 && w.pinyinPlain.length <= 7));
    const puzzles = SENTENCE_PUZZLES.filter(p=>level==='all'||p.hsk===level);
    assert.ok(puzzles.length >= 4);
    assert.equal(new Set(puzzles.map(p=>p.hanziTokens.join(''))).size,puzzles.length);
  }
});

test('Market stock links to matching cards and no two items have the same name at checkout', () => {
  const all = [...SHOP_SHELF_ITEMS,...MENU_DISHES];
  assert.equal(new Set(all.map(i=>i.hanzi)).size,all.length);
  for (const item of SHOP_SHELF_ITEMS) {
    const card = HANZI_VOCAB.find(w=>w.id===item.id);
    assert.equal(card.hanzi,item.hanzi);
    assert.equal(card.pinyin,item.pinyin);
    for (const qty of [1,2]) {
      const line = orderLines(item,qty);
      assert.equal(line.hanzi,'我要'+(qty===1?'一':'两')+item.measureWord+item.hanzi+'。');
      assert.doesNotMatch(line.pinyin,/undefined|\p{Script=Han}/u);
      assert.ok(line.meaning.includes(String(qty)));
    }
  }
});

test('Every unlock fits on the two three-tier shelves and has separate stock', () => {
  const items = shopInventory(MENU_DISHES);
  assert.equal(items.length, SHOP_SHELF_ITEMS.length + MENU_DISHES.length);
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const side of ['left', 'right']) {
    assert.ok(items.filter(item => item.shelf === side).length <= 9);
  }
  for (const item of items) {
    assert.ok(['left', 'right'].includes(item.shelf));
    assert.ok(orderLines(item, 2).hanzi.endsWith(item.hanzi + '。'));
  }
});

test('Sales include quantities, tips, and only purchased upgrades', () => {
  assert.deepEqual(saleReward(20,2,[],false,true),{coins:40,xp:15,reputation:6});
  assert.deepEqual(saleReward(20,2,['lanterns','steamer'],true,false),{coins:71,xp:23,reputation:12});
  assert.deepEqual(saleReward(20,2,['tea_table','master_wok'],false,true),{coins:58,xp:20,reputation:16});
});

test('Every workshop has a distinct scene and three illustrated, playable vocabulary choices', () => {
  const scenes = new Set();
  function art(name) {
    const bytes = readFileSync(new URL('../public/art/' + name + '.webp', import.meta.url));
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', name);
    return bytes;
  }
  for (const [shop, ids] of Object.entries(CITY_LESSONS)) {
    scenes.add(art(shop).toString('base64'));
    assert.equal(new Set(ids).size, 3, shop);
    for (const id of ids) {
      assert.ok(HANZI_VOCAB.some(word => word.id === id), id);
      art('wares/' + id);
    }
  }
  for (const shop of ['wholesale', 'tea-room', 'library']) {
    scenes.add(art(shop).toString('base64'));
  }
  assert.equal(scenes.size, 7);
});
