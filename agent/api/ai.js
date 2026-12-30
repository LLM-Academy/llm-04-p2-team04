/* 챗봇 AI를 부르는 서버 코드 (Vercel). 키는 여기 적지 말고 Vercel 환경 변수 GEMINI_API_KEY에 넣기
   다른 AI로 바꾸기: callOne() 하나만 새로 쓰면 됨. 지시문과 모양(schema)을 받아서 JSON을 돌려주면 끝
   AI가 안 되면 화면이 알아서 규칙으로 돌아감 */
const fs = require('fs'), path = require('path');
/* 앞에서부터 씀. 붐비거나(503) 무료 사용량이 끝나면(429) 다음 모델로 넘어감 */
const MODELS = (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite,gemini-3.8-flash,gemini-3.1-flash-lite,gemini-3.6-flash').split(',').map(m => m.trim());

async function callAI(system, text, schema) {
  const end = Date.now() + 12000; let last;
  for (const model of MODELS) {
    const left = end - Date.now(); if (left < 1500) break;
    try { return await callOne(model, system, text, schema, Math.min(left, 5000)); }
    catch (e) { last = e; console.error('AI 오류', model, e.status || e.name); if ([400, 401, 403].includes(e.status)) break; }
  }
  throw last;
}

async function callOne(model, system, text, schema, ms) {
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY, 'Api-Revision': '2026-05-20' },
    body: JSON.stringify({
      model, store: false, system_instruction: system, input: text,
      /* 3.8은 minimal을 못 씀 */
      generation_config: { thinking_level: model.includes('3.8') ? 'low' : 'minimal' },
      response_format: { type: 'text', mime_type: 'application/json', schema }
    }),
    signal: AbortSignal.timeout(ms)
  });
  if (!r.ok) throw Object.assign(new Error('AI ' + r.status), { status: r.status });
  const d = await r.json();
  return JSON.parse((d.steps || []).filter(s => s.type === 'model_output').flatMap(s => s.content || []).filter(c => c.type === 'text').map(c => c.text).join(''));
}

const str = { type: 'string' };
const list = items => ({ type: 'array', items });
const obj = p => ({ type: 'object', properties: p, required: Object.keys(p) });
const FIXES = list(obj({ from: str, to: str }));
const words = list(str);
/* AI가 읽는 글은 agent 폴더의 지시문.md와 디자인설명서.md에 있음. 말을 고칠 때는 그 파일만 고치기 */
const read = name => fs.readFileSync(path.join(process.cwd(), name), 'utf8').replace(/\r/g, '').normalize('NFC');
const part = (t, title) => { const a = t.indexOf('\n## ' + title); if (a < 0) throw new Error('지시문에 "' + title + '" 제목이 없음'); const b = t.indexOf('\n## ', a + 4); return t.slice(a, b < 0 ? undefined : b).trim(); };
let G; const guide = () => {
  if (G) return G;
  const t = read('지시문.md'), d = read('디자인설명서.md'), spell = part(t, '맞춤법');
  const book = '\n\n# 디자인 설명서\n' + (d.split('<!-- AI가 읽는 곳 시작 -->')[1] || d).split('<!-- AI가 읽는 곳 끝 -->')[0].trim();
  return G = { read: part(t, '글 읽기와 문구') + '\n\n' + spell + book, edit: part(t, '말로 고치기') + book, spell: '포스터에 들어갈 글의 맞춤법만 본다.\n' + spell };
};
const pick = (...a) => ({ type: 'string', enum: ['그대로', ...a] });
const COLOR = pick('그린', '옐로', '블루', '화이트', '베이지', '블루그레이', '핑크', '초코', '토마토', '라벤더', '민트', '검정', '버터', '버건디');
const TASKS = {
  /* 편집 화면에서 규칙이 못 알아들은 말. 여기 있는 칸만 바꿀 수 있음 */
  edit: obj({ background: COLOR, textColor: COLOR, font: pick('세리프', '고딕', '통통·레트로', '손글씨'), design: str, parts: list(obj({ what: { type: 'string', enum: ['제목', '디저트', '가격', '메뉴 이름', '가게 이름', '짧은 설명', '작은 글자'] }, how: { type: 'string', enum: ['크게', '작게', '굵게', '얇게'] } })), title: str, sub: str, prices: list(obj({ name: str, price: str })), ask: str }),
  read: obj({ menus: list(obj({ name: str, price: str })), shop: str, mood: { type: 'string', enum: ['젊은 손님', '아이와 가족', '고급스러운 느낌', '누구나'] }, say: str, plan: str, titleKo: str, titleEn: str, lines: words, photo: words, draw: words, fixes: FIXES,
    /* 포스터 만들기 전에 사장님께 되물을 질문 (지시문의 "먼저 되묻기"). 화면이 아직 안 읽으면 그냥 무시됨 */
    asks: list(obj({ q: str, picks: words })) }),
  spell: obj({ fixes: FIXES })
};

/* 한 사람이 무료 사용량을 다 쓰지 못하게: 1분에 10번까지 */
const hits = new Map();
function tooMany(ip) {
  const now = Date.now(), a = (hits.get(ip) || []).filter(t => now - t < 60000);
  a.push(now); hits.set(ip, a); if (hits.size > 500) hits.delete(hits.keys().next().value);
  return a.length > 10;
}

module.exports = async (req, res) => {
  const end = (code, body) => { res.statusCode = code; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(body)); };
  if (req.method !== 'POST') return end(405, { no: 'post' });
  let from = ''; try { from = new URL(req.headers.origin).host; } catch {}
  if (from !== req.headers.host) return end(403, { no: 'origin' });
  if (!process.env.GEMINI_API_KEY) return end(503, { no: 'key' });
  if (tooMany(String(req.headers['x-forwarded-for'] || '').split(',')[0])) return end(429, { no: 'many' });
  let b; try { b = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; } catch {}
  const t = b && Object.hasOwn(TASKS, b.task) && TASKS[b.task], text = b && typeof b.text === 'string' ? b.text.trim() : '';
  if (!t || !text || text.length > (b.task === 'edit' ? 800 : 400)) return end(400, { no: 'input' });
  try { return end(200, await callAI(guide()[b.task], text, t)); }
  catch (e) { if (!e.status) console.error('서버 오류', e.message); return end(e.status === 429 ? 429 : 502, { no: 'ai' }); }
};
