#!/usr/bin/env python3
"""Сжатие копии сайта перед выкладкой на Pages (26.12.2026): предел GitHub – 1 ГБ на сайт.

szhat.py <папка сайта> <папка кэша>
mp3 → 48 кбит/с моно (голосу хватает), png → палитра pngquant. Имена и ссылки прежние.
Меняется ТОЛЬКО копия для выкладки, исходники в репо не трогаются.
Файл не сжался или стал не меньше – остаётся оригинал: из-за сжатия выкладка не падает.
"""
import hashlib, os, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

VER = "v1"  # поменял параметры сжатия – подними версию, кэш пересоберётся
BEZ_SZHATIYA = ("golos-besplatnyy-vybor-", "golosa-")  # страницы сравнения голосов: там важен оригинал
PREDEL = 1074  # МБ (1 ГиБ): deploy-pages предупреждает, когда архив сайта больше
site, cache = Path(sys.argv[1]), Path(sys.argv[2])
cache.mkdir(parents=True, exist_ok=True)


def mp3(src, dst):
    return ["lame", "--quiet", "--mp3input", "-m", "m", "-b", "48", "--resample", "24", src, dst]


def png(src, dst):
    return ["pngquant", "--quality", "80-98", "--speed", "3", "--strip", "--output", dst, src]


KAK = {".mp3": mp3, ".png": png}


def odin(f):
    data = f.read_bytes()
    k = cache / f"{VER}-{hashlib.sha256(data).hexdigest()}{f.suffix.lower()}"
    net = k.with_suffix(".net")  # отметка «сжимать нечего»
    novyy = False
    if not k.exists() and not net.exists():
        novyy = True
        tmp = k.with_name(f"tmp-{os.getpid()}-{hashlib.sha256(str(f).encode()).hexdigest()}{f.suffix.lower()}")
        try:
            r = subprocess.run(KAK[f.suffix.lower()](str(f), str(tmp)), capture_output=True, timeout=240)
            if r.returncode == 0 and tmp.exists() and 500 < tmp.stat().st_size < len(data) * 0.95:
                os.replace(tmp, k)
            elif r.returncode in (0, 98, 99):  # 98/99 – pngquant: меньше или без потери качества не выходит
                net.touch()
            else:
                print(f"::warning::не сжат {f.relative_to(site)}: код {r.returncode} {r.stderr[:150]!r}")
        except (OSError, subprocess.TimeoutExpired) as e:
            print(f"::warning::не сжат {f.relative_to(site)}: {e}")
        finally:
            tmp.unlink(missing_ok=True)
    if k.exists():
        shutil.copyfile(k, f)
        return f.suffix.lower(), len(data), k.stat().st_size, novyy, k.name
    return f.suffix.lower(), len(data), len(data), novyy, net.name


files = [f for f in site.rglob("*") if f.suffix.lower() in KAK and f.is_file()
         and not f.relative_to(site).parts[0].startswith(BEZ_SZHATIYA)]
with ThreadPoolExecutor(os.cpu_count()) as ex:
    res = list(ex.map(odin, files))
nuzhny = {r[4] for r in res}
for k in cache.iterdir():  # чтобы кэш не рос от удалённых файлов
    if k.name not in nuzhny:
        k.unlink()
for s in KAK:
    r = [x for x in res if x[0] == s]
    print(f"{s}: {len(r)} шт., {sum(x[1] for x in r)/1e6:.0f} → {sum(x[2] for x in r)/1e6:.0f} МБ, сжато сейчас {sum(x[3] for x in r)}")
ves = sum(f.stat().st_size for f in site.rglob("*") if f.is_file()) / 1e6
(site / "ves.txt").write_text(f"{ves:.0f}\n")  # читает proverka-artefakta.sh
print(f"::{'warning' if ves > 1050 else 'notice'}::Сайт {ves:.0f} МБ, предел Pages {PREDEL} МБ")
