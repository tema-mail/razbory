#!/usr/bin/env python3
"""Проверка черновика страницы по шаблонам «Попадание в ответы ИИ» (ИИ-1, ИИ-2, ИИ-3).

Запуск:
  proverka.py черновик.md --tip usluga|model|hab [--model "BYD Seal 06"] [--gorod Минск] [--chuzhoy]
Черновик – Markdown: # H1, ## H2, ### H3, вопросы FAQ строками «В: …?» или H3 с «?».
--chuzhoy – чужой текст для сверки: не валить за длинное тире.
Код 0 – всё прошло, 1 – есть провалы (печатает НЕТ с причиной), 2 – ошибка запуска.
Пороги языка (длина фраз, цифры) сняты 07.12.2026 с 262 страниц bycars.by; набор блоков и «Нет» в FAQ –
наша цель по лучшей их странице, строже среднего по их сайту (полный набор у них на меньшинстве страниц).
"""
import argparse
import re
import statistics
import sys
from pathlib import Path

BAN = r"\b(лучш(?:ий|ая|ее|ие|их|им|ими|его|ей|ую|ему)\b|качественн\w+|профессионал\w*|индивидуальн\w+ подход\w*|уникальн\w+ предложени\w+)"
REF = r"(сказано|указано|описано|перечислено|см\.?)\s+(выше|ниже)|\bвыше мы\b|\bниже мы\b"

NEED = {  # группы обязательных H2: (название, регулярка)
    "usluga": [("состав: «Что проверяем / делаем / входит»", r"что (проверяем|делаем|входит|обслуживаем)|какие системы"),
               ("границы: «Что не входит» или «Где заканчивается»", r"не входит|где заканчивается|ограничени|границ"),
               ("до работы: «перед …» / «до начала»", r"перед|до начала|подготовк"),
               ("после работы: «Что проверяем после»", r"после"),
               ("этапы: «Этапы работы» / «Как проходит»", r"этап|как проходит"),
               ("FAQ: «Частые вопросы»", r"вопросы\b|частые вопрос|ответы на"),
               ("запись: «Как записаться»", r"записат|запиши|записать")],
    "hab": [("выбор: «Как выбрать» или таблица критериев", r"как выбрать|критери|сравн"),
            ("состав: «Что входит»", r"входит|как будет выглядеть|какие"),
            ("процесс: «Как проходит»", r"как проходит|этап"),
            ("FAQ: «Частые вопросы»", r"вопросы\b|частые вопрос|ответы на"),
            ("запись: «Как записаться»", r"записат|запиши|записать")],
}
NEED["model"] = NEED["usluga"]
SKIP_DIGITS = r"вопрос|записат|запиши|этап|заканчивается|не входит"


def sentences(text):
    t = re.sub(r"^\s*([-*]|\d+\.)\s+", "", text, flags=re.M)
    out = []
    for line in t.splitlines():
        if line.lstrip().startswith(("#", "|")):
            continue
        out += [s for s in re.split(r"(?<=[.!?])\s+", line) if len(s.split()) >= 3]
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--tip", required=True, choices=["usluga", "model", "hab"])
    ap.add_argument("--model", default="")
    ap.add_argument("--gorod", default="")
    ap.add_argument("--chuzhoy", action="store_true")
    a = ap.parse_args()
    if a.tip == "model" and not a.model:
        print("для --tip model нужен --model")
        return 2
    md = Path(a.file).read_text(encoding="utf-8")
    lines = md.splitlines()
    res = []

    def check(ok, name, why=""):
        res.append((ok, name, why))

    h1 = next((l[2:].strip() for l in lines if l.startswith("# ")), "")
    check(bool(h1), "H1 есть", "нет строки «# …»")
    if a.gorod:
        check(a.gorod.lower() in h1.lower(), f"город «{a.gorod}» в H1", h1)

    # секции по H2
    secs, cur = [], None
    intro_lines = []
    for l in lines:
        if l.startswith("## "):
            cur = [l[3:].strip(), []]
            secs.append(cur)
        elif cur:
            cur[1].append(l)
        elif not l.startswith("#"):
            intro_lines.append(l)
    heads = [s[0] for s in secs]

    # анонс
    paras = [p.strip() for p in "\n".join(intro_lines).split("\n\n") if p.strip() and not p.strip().startswith("**")]
    intro = paras[0] if paras else ""
    first = sentences(intro)[0] if sentences(intro) else ""
    check(bool(intro), "анонс до первого H2", "нет текста между H1 и первым H2")
    check(len(first.split()) <= 40, "первая фраза анонса до 40 слов", f"{len(first.split())} слов: {first[:90]}")
    if a.tip != "hab":
        check(bool(re.search(r"\d", intro)), "цифра в анонсе (срок, гарантия, цена)", intro[:120])
    if a.model:
        check(a.model.lower() in intro.lower(), f"модель «{a.model}» в анонсе", intro[:120])

    # обязательные H2
    for name, rx in NEED[a.tip]:
        check(any(re.search(rx, h, re.I) for h in heads), f"блок {name}", "заголовки: " + " / ".join(heads))

    # FAQ
    faq = next((s for s in secs if re.search(r"вопросы\b|частые вопрос|ответы на", s[0], re.I)), None)
    if faq:
        body = faq[1]
        qi = [i for i, l in enumerate(body) if re.match(r"\s*(В:|###).*\?\s*$", l) or re.match(r"\s*В:", l)]
        answers = []
        for i in qi:
            nxt = next((body[j].strip() for j in range(i + 1, len(body)) if body[j].strip()), "")
            answers.append(nxt)
        lo = 4 if a.tip == "hab" else 5
        check(lo <= len(qi) <= 8, f"FAQ {lo}–8 вопросов", f"вопросов: {len(qi)}")
        no = sum(1 for x in answers if re.match(r"(Нет|Не\s)", x))
        need_no = 1 if a.tip == "hab" else 2
        check(no >= need_no, f"в FAQ минимум {need_no} ответа «Нет»", f"ответов с «Нет»: {no}")

    # язык
    sents = sentences(md)
    L = [len(s.split()) for s in sents]
    if L:
        med, long_ = statistics.median(L), sum(x > 25 for x in L) / len(L)
        check(med <= 14, "фразы короткие: медиана до 14 слов", f"медиана {med}")
        check(long_ <= 0.08, "фраз длиннее 25 слов не больше 8 %", f"{long_:.0%}")
    bad = sorted(set(m.group(0).lower() for m in re.finditer(BAN, md, re.I)))
    check(not bad, "без похвалы (лучший, качественно, профессионалы)", ", ".join(bad))
    check("!" not in re.sub(r"<!--.*?-->", "", md), "без восклицательных знаков", "есть «!»")
    refs = [m.group(0) for m in re.finditer(REF, md, re.I)]
    check(not refs, "абзацы без отсылок «выше / ниже»", ", ".join(refs))
    if not a.chuzhoy:
        check("—" not in md, "только короткое тире «–»", f"длинных тире: {md.count('—')}")
    check("[НУЖЕН ФАКТ" not in md, "нет пропусков «[НУЖЕН ФАКТ]»", f"пропусков: {md.count('[НУЖЕН ФАКТ')}")

    # цифры по блокам
    content = [s for s in secs if not re.search(SKIP_DIGITS, s[0], re.I)]
    if content and a.tip != "hab":
        with_d = sum(1 for s in content if re.search(r"\d", "\n".join(s[1])))
        check(with_d / len(content) >= 0.3, "цифры в 30 %+ содержательных блоков", f"{with_d} из {len(content)}")

    # таблица, плашка, «что прислать»
    check(sum(1 for l in lines if l.strip().startswith("|")) >= 3, "есть таблица", "нет строк «| … |»")
    check(bool(re.search(r"\*\*[А-ЯЁ][^*\n]{1,40}:\*\*", md)), "есть плашка «**На заметку:**» / «**Внимание:**»", "")
    if a.tip != "hab":
        check(bool(re.search(r"присла|пришлит|подготов|взять с собой", md, re.I)), "есть «что прислать / подготовить»", "")

    # модель в заголовках
    if a.model:
        mh = [h for h in heads if not re.search(r"этап", h, re.I)]
        hit = sum(1 for h in mh if a.model.split()[0].lower() in h.lower())
        check(hit >= len(mh) / 2, f"марка/модель в половине H2", f"{hit} из {len(mh)}")

    fails = [r for r in res if not r[0]]
    for ok, name, why in res:
        print(("ОК   " if ok else "НЕТ  ") + name + ("" if ok or not why else f" – {why}"))
    print(f"\nитог: {len(res) - len(fails)} из {len(res)}" + (" – можно на вёрстку" if not fails else " – править"))
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
