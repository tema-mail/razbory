"""Проверка текстов FAQ по стандарту v2 и против текста живого сайта.

python3 proverka.py <faq.md> <папка с текстом сайта> "<название компании>" [--json out.json]

Формат faq.md:
  === key | path | label | H1 | title | description
  lead: текст под H1
  ## Группа
  > Шаг | текст шага
  ### Вопрос?
  Ответ одним абзацем.
  - пункт списка
  было: старый вопрос с сайта – если вопрос усиливает существующий
"""
import re, sys, glob, json

src, corpus_dir, brand = sys.argv[1], sys.argv[2], sys.argv[3]
out_json = sys.argv[sys.argv.index('--json') + 1] if '--json' in sys.argv else None

def norm_num(s):
    return re.sub(r'[\s  ]', '', s).replace(',', '.')

corpus = ''
for f in glob.glob(f'{corpus_dir}/*.txt'):
    corpus += open(f, encoding='utf-8').read() + '\n'
corpus_n = norm_num(corpus)

tabs, cur_tab, cur_group, cur_item = [], None, None, None
for raw in open(src, encoding='utf-8'):
    line = raw.rstrip('\n')
    if not line.strip() or line.startswith('#!'):
        continue
    if line.startswith('=== '):
        k, path, label, h1, title, desc = [x.strip() for x in line[4:].split('|')]
        cur_tab = dict(key=k, path=path, label=label, h1=h1, title=title, description=desc, lead='', groups=[])
        tabs.append(cur_tab); cur_group = cur_item = None
    elif line.startswith('lead:'):
        cur_tab['lead'] = line[5:].strip()
    elif line.startswith('## '):
        cur_group = dict(title=line[3:].strip(), steps=[], items=[]); cur_tab['groups'].append(cur_group); cur_item = None
    elif line.startswith('> '):
        t, x = [s.strip() for s in line[2:].split('|', 1)]
        cur_group['steps'].append(dict(title=t, text=x))
    elif line.startswith('### '):
        cur_item = dict(q=line[4:].strip(), a='', list=[], old=''); cur_group['items'].append(cur_item)
    elif line.startswith('- '):
        cur_item['list'].append(line[2:].strip())
    elif line.startswith('было:'):
        cur_item['old'] = line[5:].strip()
    else:
        cur_item['a'] = (cur_item['a'] + ' ' + line.strip()).strip()

NUM = re.compile(r'\d[\d   ]*(?:[.,:]\d+)?')
CTA = re.compile(r'\b(позвоните|звоните|запишитесь|записывайтесь|оставьте заявку|закажите|приходите|приезжайте|обращайтесь|успейте)\b', re.I)
SUPER = re.compile(r'\b(лучш\w*|самы[йяе]\w*|идеальн\w*|уникальн\w*|№\s?1|номер один|непревзойд\w*|безупречн\w*)\b', re.I)
WE = re.compile(r'(?<![\w-])(мы|нас|нам|наш\w*)(?![\w-])', re.I)

errors, warns, n_items, n_old = [], [], 0, 0
seen_q = {}

def check_nums(text, where):
    for m in NUM.finditer(text):
        tok = m.group(0).strip()
        digits = re.sub(r'\D', '', tok)
        if len(digits) < 2:
            continue
        if norm_num(tok) not in corpus_n:
            errors.append(f'{where}: число «{tok}» не найдено на сайте')

def common(text, where):
    if '—' in text:
        errors.append(f'{where}: длинное тире')
    if CTA.search(text):
        errors.append(f'{where}: призыв «{CTA.search(text).group(0)}»')
    if SUPER.search(text):
        errors.append(f'{where}: превосходная степень «{SUPER.search(text).group(0)}»')
    check_nums(text, where)

for t in tabs:
    w = f'[{t["key"]}]'
    if not 30 <= len(t['title']) <= 65:
        errors.append(f'{w} title {len(t["title"])} знаков')
    if not 70 <= len(t['description']) <= 160:
        errors.append(f'{w} description {len(t["description"])} знаков')
    for fld in ('title', 'description', 'h1', 'lead'):
        common(t[fld], f'{w} {fld}')
    if brand.lower() not in t['lead'].lower():
        warns.append(f'{w} в лиде нет названия компании')
    for g in t['groups']:
        for s in g['steps']:
            common(s['title'] + ' ' + s['text'], f'{w} шаг «{s["title"]}»')
        for it in g['items']:
            n_items += 1
            n_old += bool(it['old'])
            q, a, ls = it['q'], it['a'], it['list']
            wq = f'{w} «{q[:50]}»'
            if not q.endswith('?'):
                errors.append(f'{wq}: вопрос без «?»')
            if brand.lower() in q.lower():
                errors.append(f'{wq}: название компании в вопросе – вопрос звучит не как у клиента')
            if q.lower() in seen_q:
                errors.append(f'{wq}: вопрос повторяется ({seen_q[q.lower()]})')
            seen_q[q.lower()] = t['key']
            full = a + (' ' + ' '.join(ls) if ls else '')
            if brand.lower() not in a.lower():
                errors.append(f'{wq}: в ответе нет названия компании')
            ln = len(a)
            if ls:
                if not 120 <= ln <= 380 or len(full) > 1000:
                    errors.append(f'{wq}: со списком абзац {ln}, всего {len(full)} знаков')
            elif not 220 <= ln <= 380:
                errors.append(f'{wq}: ответ {ln} знаков (нужно 220–380)')
            if WE.search(full):
                errors.append(f'{wq}: «{WE.search(full).group(0)}» вместо названия компании')
            common(full, wq)

print(f'Вкладок {len(tabs)}, вопросов {n_items}, из них усилены старые {n_old}')
print(f'Ошибок {len(errors)}, предупреждений {len(warns)}')
for e in errors:
    print('ОШИБКА', e)
for x in warns:
    print('внимание', x)
if out_json:
    json.dump(dict(brand=brand, tabs=tabs), open(out_json, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sys.exit(1 if errors else 0)
