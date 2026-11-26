const fs=require('fs'),assert=require('node:assert/strict');const l=JSON.parse(fs.readFileSync(__dirname+'/../dist/lexicon.json','utf8'));
assert.equal(l.words.length,3000);assert.equal(new Set(l.words.map(w=>w.en)).size,3000);assert.equal(new Set(l.words.map(w=>w.id)).size,3000);
for(const w of l.words){assert.match(w.en,/^[a-z]+$/);assert.ok(w.ru.length);assert.ok(w.senses.length);assert.ok(w.association.includes(w.en)||w.associationType==='Авторская мнемосцена');assert.ok(l.categories.some(c=>c.id===w.category));for(const s of w.senses){assert.ok(s.ru.every(r=>/[а-яА-Я]/.test(r)));assert.ok(s.ru.every(r=>!r.includes('[[')))}}
for(const [en,ru] of [['tell','рассказывать'],['make','делать'],['very','очень'],['love','любовь'],['key','ключ']])assert.ok(l.words.find(w=>w.en===en).ru.includes(ru));
const d=JSON.parse(fs.readFileSync(__dirname+'/../dist/diagnostic.json'));assert.equal(d.length,8);for(const skill of d)for(const level of ['A1','A2','B1'])assert.equal(skill.levels[level].length,2);
console.log('PASS: 3000 distinct dictionary headwords, translations, categories, mnemonic metadata, common-sense overrides and 48 diagnostic probes.');
