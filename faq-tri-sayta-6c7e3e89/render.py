"""JSON после proverka.py → stranitsa.md подстраницы с полным текстом FAQ.
python3 render.py <faq.json> <папка> "<сайт>" "<вывод одной строкой>"
"""
import json, sys
from pathlib import Path

data = json.load(open(sys.argv[1], encoding='utf-8'))
out, site, vyvod = Path(sys.argv[2]), sys.argv[3], sys.argv[4]
out.mkdir(exist_ok=True)
n = sum(len(g['items']) for t in data['tabs'] for g in t['groups'])
def pl(k, a, b, c):
    k10, k100 = k % 10, k % 100
    return a if k10 == 1 and k100 != 11 else b if 2 <= k10 <= 4 and not 12 <= k100 <= 14 else c

n_old = sum(bool(i['old']) for t in data['tabs'] for g in t['groups'] for i in g['items'])

L = [f'# FAQ {site} – полный текст', '',
     f'**Вывод.** {vyvod}', '',
     f'{len(data["tabs"])} {pl(len(data["tabs"]),"страница","страницы","страниц")}, {n} {pl(n,"вопрос","вопроса","вопросов")}, из них {n_old} – усиленные вопросы, которые уже стоят на сайте. '
     'Под такими вопросами строка «Было на сайте» – как вопрос и ответ звучат сейчас. '
     'Каждое число в ответах найдено кодом в тексте живого сайта.', '',
     '[← к общему отчёту](../)', '']
L.append('**Страницы:** ' + ' · '.join(f'{t["path"]} ({t["label"]})' for t in data['tabs']))
L.append('')
for t in data['tabs']:
    L += [f'## {t["label"]} – {t["path"]}', '',
          f'- **H1:** {t["h1"]}',
          f'- **Title:** {t["title"]}',
          f'- **Description:** {t["description"]}', '',
          f'> {t["lead"]}', '']
    for g in t['groups']:
        L += [f'### {g["title"]}', '']
        if g['steps']:
            L.append('Путь клиента (шагами, в разметку FAQPage не идёт):')
            L.append('')
            for k, s in enumerate(g['steps'], 1):
                L.append(f'{k}. **{s["title"]}** – {s["text"]}')
            L.append('')
        for it in g['items']:
            L += [f'**{it["q"]}**', '', it['a'], '']
            if it['list']:
                L += [f'- {x}' for x in it['list']] + ['']
            if it['old']:
                L += [f'*Было на сайте:* {it["old"]}', '']
(out / 'stranitsa.md').write_text('\n'.join(L), encoding='utf-8')
print(out, n, n_old)
