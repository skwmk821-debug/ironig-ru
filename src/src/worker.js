// Прокси: забирает расписание с ironig.shahaf.site, разбирает таблицу и отдаёт JSON на русском.
const SRC = 'https://ironig.shahaf.site/';
const G = { 'ז': 7, 'ח': 8, 'ט': 9, 'י': 10, 'יא': 11, 'יב': 12 };
const DAYS = { 'ראשון': 'Воскресенье', 'שני': 'Понедельник', 'שלישי': 'Вторник', 'רביעי': 'Среда', 'חמישי': 'Четверг', 'שישי': 'Пятница', 'שבת': 'Суббота' };
const S = { 'רגע של בוקר': 'Утренний момент', 'עברית (לשון והבעה)': 'Иврит (язык и выражение)', 'עברית': 'Иврит', 'מדע': 'Наука', 'ספרות': 'Литература', 'מס"ע': 'Мас’а (путешествие)', 'מתמטיקה': 'Математика', 'אנגלית': 'Английский', 'ערבית': 'Арабский', 'כישורי חיים': 'Жизненные навыки', 'גיאוגרפיה': 'География', 'אוריינות דיגטלית': 'Цифровая грамотность', 'אוריינות דיגיטלית': 'Цифровая грамотность', 'פל"א': 'Пл’а', 'שאר רוח': 'Шеар Рух', 'היסטוריה': 'История', 'תנ"ך': 'Танах', 'אזרחות': 'Гражданство', 'ביולוגיה': 'Биология', 'פיזיקה': 'Физика', 'כימיה': 'Химия', 'חינוך': 'Классный час' };
const E = { 'עיצוב גרפי': 'графический дизайн', 'כדורגל': 'футбол', 'תיאטרון': 'театр', "ג'יודיטסו": 'джиу-джитсу', 'היפ הופ': 'хип-хоп', 'אימון כושר': 'фитнес-тренировка', 'אמנות': 'искусство' };
const RM = { 'מחשבים': 'компьютерный класс', 'אומנות': 'арт-студия', 'שילוב': 'интеграция' };
const TEACH = { 'פלורין דניאל': 'Флорин Даниэль', 'ברלב מיכל': 'Барлав Михаль', 'אסרס שושי': 'Асрас Шоши', 'יופה בחייב דיאנה': 'Юфа Бхеев Диана', 'אטיאס זטלאוי שיר': 'Атиас Зетлауи Шир', 'גוברמן דוד': 'Губерман Давид', 'טולדנו קים': 'Толедано Ким', "אבו אלהיג'א דועאא שמא": 'Абу эль-Хиджа Дуаа Шама', 'באש סמאח': 'Баш Самах', 'אמור אורנה': 'Амор Орна', 'מלשינה סבטלנה': 'Малшина Светлана', 'פדורובסקי אלכסנדרה': 'Федоровски Александра', 'קוזק בוריס': 'Козак Борис', 'לוי ענת': 'Леви Анат', 'אטיאס נוי': 'Атиас Ной', 'גרשגורן צחי': 'Гершгорн Цахи', 'אוקונין ערן': 'Окунин Эран', 'פלנסיה ירדן': 'Валенсия Ярден', 'פיינרו אור': 'Файнеро Ор', 'אבו רוקן וופאא': 'Абу Рокен Вафаа', 'יופה מרינה': 'Юфа Марина', 'זזון לאה': 'Зазон Лея' };
const LET = { 'א': 'а', 'ב': 'б', 'ג': 'г', 'ד': 'д', 'ה': 'х', 'ו': 'в', 'ז': 'з', 'ח': 'х', 'ט': 'т', 'י': 'й', 'כ': 'к', 'ך': 'к', 'ל': 'л', 'מ': 'м', 'ם': 'м', 'נ': 'н', 'ן': 'н', 'ס': 'с', 'ע': 'а', 'פ': 'п', 'ף': 'п', 'צ': 'ц', 'ץ': 'ц', 'ק': 'к', 'ר': 'р', 'ש': 'ш', 'ת': 'т' };

const norm = s => s.replace(/[״“”]/g, '"').replace(/[׳’‘`]/g, "'").replace(/\s+/g, ' ').trim();
// Неизвестные имена: грубая транслитерация (добавьте имя в TEACH, чтобы получить точное написание)
const translit = s => s.split(' ').map(w => { const r = [...w].map(c => LET[c] ?? c).join(''); return r.charAt(0).toUpperCase() + r.slice(1); }).join(' ');
export const teacher = s => { s = norm(s); return TEACH[s] || translit(s); };
export function room(x) {
  x = norm(x || '').replace(/^\(|\)$/g, '').trim(); if (!x) return '';
  let m = x.match(/^חדר\s*(יא|יב|[זחטי])\s*-?\s*(\d+)$/); if (m) return `каб. ${G[m[1]]}-${m[2]}`;
  m = x.match(/^מצדה\s*-\s*(.+)$/);
  if (m) { const r = m[1].trim(), g = r.match(/^הקבצה\s*(\d+)$/); return 'Мецада · ' + (g ? 'группа ' + g[1] : RM[r] || r); }
  return x;
}
const GL = { 'א': 'А', 'ב': 'Б', 'ג': 'В' };
function group(r) { const m = r.match(/^הקבצה\s*([אבג])\s*(\d*)$/); return m ? `группа ${GL[m[1]]}${m[2]}` : r; }
export function subj(s) {
  s = norm(s); if (S[s]) return S[s];
  const p = s.split(/\s+-\s+/);
  if (p.length > 1) {
    const h = p[0], rest = p.slice(1).join(' - ');
    if (h === 'לימודי בחירה') return 'По выбору · ' + (E[rest] || rest);
    if (h === 'חינוך גופני') return 'Физкультура · ' + ({ 'בנים': 'мальчики', 'בנות': 'девочки' }[rest] || rest);
    return subj(h) + ' · ' + group(rest);
  }
  return s;
}
function text(h) {
  return h.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n').replace(/<(b|strong)\b[^>]*>/gi, '**').replace(/<\/(b|strong)>/gi, '**')
    .replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
function cell(t) {
  const items = []; let cur = null;
  for (const raw of t.split('\n')) {
    const line = norm(raw); if (!line) continue;
    let m = line.match(/^\*\*(.+?)\*\*\s*(\(.+\))?$/);
    if (m) { cur = { s: subj(m[1]), r: room(m[2]), t: '' }; items.push(cur); continue; }
    if (line.includes('<-')) {
      const [nw, rest] = line.split(/\s*<-\s*/); const i = rest.search(/מצדה|חדר/);
      const old = (i < 0 ? rest : rest.slice(0, i)).trim(), rm = i < 0 ? '' : rest.slice(i);
      items.push({ chg: 'Замена', s: `${teacher(nw)} вместо ${teacher(old)}`, r: room(rm) }); cur = null; continue;
    }
    if (line.startsWith('ביטול')) {
      const b = line.replace(/^ביטול\s*/, ''), i = b.lastIndexOf(',');
      items.push({ cx: 'Отмена', s: subj(i < 0 ? b : b.slice(0, i)), t: i < 0 ? '' : teacher(b.slice(i + 1)) }); cur = null; continue;
    }
    if (cur && !cur.t) { cur.t = teacher(line); continue; }
    items.push({ chg: 'Изменение', s: subj(line), r: '' }); cur = null;
  }
  return items;
}
export function parse(html) {
  const days = [];
  for (const tb of html.match(/<table[\s\S]*?<\/table>/gi) || []) {
    const rows = tb.match(/<tr[\s\S]*?<\/tr>/gi) || [];
    const cells = r => [...r.matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(m => text(m[1]));
    const head = cells(rows[0] || '').map(c => norm(c).match(/יום\s+(\S+)\s+(\d\d\.\d\d)/));
    if (head.filter(Boolean).length < 1) continue;
    head.forEach((m, i) => { if (m) days[i] = { n: DAYS[m[1]] || m[1], d: m[2], L: {}, _i: i }; });
    for (const r of rows.slice(1)) {
      const c = cells(r), num = norm(c[0] || '').replace(/\*/g, '').match(/^(\d+)/);
      if (!num) continue;
      c.forEach((t, i) => { if (i && days[i]) { const it = cell(t); if (it.length) days[i].L[num[1]] = it; } });
    }
    break;
  }
  return days.filter(Boolean).map(({ _i, ...d }) => d);
}
export function meta(html) {
  const plain = norm(text(html)), u = plain.match(/מעודכן ל:\s*([\d.]+),\s*שעה:\s*([\d:]+)/);
  const o = html.match(/<option[^>]*\bselected\b[^>]*>\s*([^<]+?)\s*</i), c = o && norm(o[1]).match(/^(יא|יב|[זחטי])\s*-\s*(\d+)$/);
  return { updated: u ? `${u[1]}, ${u[2]}` : '', label: c ? `${G[c[1]]}-${c[2]}` : '' };
}
const json = (o, st = 200) => new Response(JSON.stringify(o), { status: st, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=30', 'access-control-allow-origin': '*' } });
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== '/api/schedule') return env.ASSETS ? env.ASSETS.fetch(req) : new Response('Not found', { status: 404 });
    const cls = u.searchParams.get('cls') || '4', week = parseInt(u.searchParams.get('week') || '0', 10) || 0;
    if (!/^\d{1,3}$/.test(cls) || Math.abs(week) > 30) return json({ error: 'bad params' }, 400);
    const r = await fetch(`${SRC}?cls=${cls}&tab=changestable&week=${week}`, { cf: { cacheTtl: 30, cacheEverything: true }, headers: { 'accept-language': 'he' } });
    const html = await r.text();
    if (u.searchParams.get('debug')) return new Response(html.slice(0, 20000), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    const days = parse(html);
    if (!days.length) return json({ error: 'table not found', hint: 'Откройте /api/schedule?debug=1 и проверьте HTML' }, 502);
    return json({ cls, week, ...meta(html), days });
  }
};
