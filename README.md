# Saturday 5 December 2026 — The World in One Day

[![make.fun](https://img.shields.io/badge/make.fun-news--image--20261205-blue)](https://make.fun/bounty/news-image-20261205)

A make.fun entry for **news-image-20261205**: sum up the world's news of
Saturday 5 December 2026 in one image.

The image is a photojournalism front page: a black masthead names the day —
**SATURDAY 5 DECEMBER 2026 — THE WORLD IN ONE DAY** — above six photographs
of the day's biggest stories:

1. F-16 down near Hormuz as Gulf tensions rise — the jet crashed near the
   Strait of Hormuz and Saudi Arabia announced a military response against
   the Houthis.
2. Russian strikes hit Kyiv and a dam across the Dnipro, killing at least
   12 people.
3. China samples asteroid Kamo'oalewa with its Tianwen-2 probe, the
   smallest body ever sampled.
4. Gunmen kill 8 at Pakistan mine, seize hostages — the attack on the
   Reko Diq mining camp, with hostages including at least two
   Australians.
5. US jobs miss sparks market sell-off — November payrolls fell 6,000 and
   an Nvidia-led tech slide dragged markets lower.
6. MI6 chief warns of catastrophic AI risks at the Doha Forum.

## How it works

`main.ts` (Node 22, standard library only) copies the picture beside it
(`entry.png`, JPEG bytes, 1024×1024, under 1 MiB) to `entry.png` in the
output directory, after checking the file is a whole JPEG or PNG inside the
gate's size limits. It runs with no network and writes the same bytes on
every run.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
