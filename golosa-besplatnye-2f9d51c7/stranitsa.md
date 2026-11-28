# Каталог бесплатных голосов – выбери на слух (28.11.2026)

**Вывод: здесь 15 бесплатных голосов с живыми образцами на русском – 7 мужских и 8 женских, роботов нет. Все ходят через уже подключённые движки: HeyGen через OpenRouter и Microsoft edge-tts. Послушай образцы и скажи, кто главный – я соберу все твои страницы выбранным голосом.**

Каждый образец – одна и та же фраза на русском, чтобы сравнивать честно. Качество звука у всех приличное, разница в тембре и акценте.

## Мужские голоса

| Голос | Движок | Плеер |
|---|---|---|
| weston | HeyGen (сейчас им звучат твои страницы) | <audio controls preload="none" src="golos-weston.mp3"></audio> |
| bram | HeyGen | <audio controls preload="none" src="golos-bram.mp3"></audio> |
| gareth | HeyGen | <audio controls preload="none" src="golos-gareth.mp3"></audio> |
| lucian | HeyGen | <audio controls preload="none" src="golos-lucian.mp3"></audio> |
| vincent | HeyGen | <audio controls preload="none" src="golos-vincent.mp3"></audio> |
| brian | Microsoft edge-tts, бесплатный навсегда | <audio controls preload="none" src="golos-brian.mp3"></audio> |
| andrew | Microsoft edge-tts | <audio controls preload="none" src="golos-andrew.mp3"></audio> |

## Женские голоса

| Голос | Движок | Плеер |
|---|---|---|
| nadine | HeyGen | <audio controls preload="none" src="golos-nadine.mp3"></audio> |
| tabitha | HeyGen | <audio controls preload="none" src="golos-tabitha.mp3"></audio> |
| noelle | HeyGen | <audio controls preload="none" src="golos-noelle.mp3"></audio> |
| meredith | HeyGen (им звучат страницы Евы) | <audio controls preload="none" src="golos-meredith.mp3"></audio> |
| sabrina | HeyGen | <audio controls preload="none" src="golos-sabrina.mp3"></audio> |
| svetlana | Microsoft edge-tts, родной русский голос | <audio controls preload="none" src="golos-svetlana.mp3"></audio> |
| emma | Microsoft edge-tts | <audio controls preload="none" src="golos-emma.mp3"></audio> |
| ava | Microsoft edge-tts | <audio controls preload="none" src="golos-ava.mp3"></audio> |

## Как это устроено и чего тут нет

- **HeyGen голоса** – озвучка через OpenRouter, модель `heygen-voice-1-turbo:free`, бесплатно. Голоса записаны англоязычными актёрами, по-русски читает движок: тембр живой, акцента почти нет. Ограничение – бесплатная квота OpenRouter: если в день её выбить, голос падает на запасной Brian (скрипт предупреждает в лог).
- **Microsoft edge-tts** – без ключа и квот, стабилен. `svetlana` – родной русский, у остальных лёгкий акцент, но говорят чисто.
- **Роботов убрал**: Piper Dmitri (тот, что орал на прошлом разборе) и старый Dmitry – их в каталоге нет.
- **Голос «artem»** (твой клон через Segmind) в каталог не включил – он платный и по правилу звучит только в финале после «всё, отправляем».

## Нужно от тебя

- Послушай и назови 1–2 голоса: главный для страниц и запасной на случай, если у HeyGen кончится бесплатная квота.
- Могу сразу перестроить вчерашний разбор процессов на выбранный голос.

## Что раскрыть

- Если ни один не понравился – подберу ещё: у edge-tts есть десятки голосов, у HeyGen через OpenRouter – несколько десятков, сделаю вторую подборку по твоим впечатлениям.
- Если захочешь свой собственный голос (клон через Segmind) на всех страницах – это платно, скажи, посчитаю.
