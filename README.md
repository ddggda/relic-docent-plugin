# relic-docent-plugin

A DeepSeek Harness (DSH) **skill bundle** for a small exhibition docent: it registers the bundled `relic-docent` skill, which answers questions about two Tang-dynasty objects — the **Gold-Inlaid Agate Bull-Head Rhyton**（镶金兽首玛瑙杯）and the **Pale-Yellow Glass Bottle with Flared Mouth and Slender Neck**（盘口细颈淡黄色琉璃瓶）.

> This is a DSH profile plugin, not a public web app or a hosted chat link. It installs into a DSH profile and survives restarts.

## Install from GitHub

In the DSH Web app:

1. Open **Plugins**.
2. Choose **Add plugin** / install a bundle.
3. Enter:

   ```text
   github:ddggda/relic-docent-plugin
   ```

   Or pin a commit for reproducibility:

   ```text
   github:ddggda/relic-docent-plugin#<full-commit-sha>
   ```

4. Enable the bundle if it is not auto-enabled.
5. In a new session, ask:

   ```text
   用 relic-docent 讲解模式，介绍一下镶金兽首玛瑙杯。
   ```

The `plugin_manager` tool can also install it from a GitHub spec (the exact syntax accepted by your DSH build may vary; `github:owner/repo` is the npm/pnpm shorthand). This repository is tested on DSH **0.2.2-rc.5 (Desktop)**.

### Already have the local copy?

This package is named `@local/relic-docent-plugin`. If the current profile already has that package installed as a linked local directory, remove it first (or use a fresh profile) before installing the GitHub copy. The bundle row id is `relic-docent-plugin`.

## What the skill does

- Acts as “小唐”, a docent for the exhibition “远方来器：唐代丝绸之路上的两件外来珍宝”.
- Scope: the two artifacts above and directly related background (Hejia Village hoard, Famen Temple crypt, Tang Chang'an / Silk Road, *rhyton*, glassmaking).
- Knowledge pack with source citations, conflict handling, 58 visitor FAQs, 30-second / 1-minute / 3-minute narratives, 20 regression questions and two-round test records.
- Honest refusal: when the knowledge pack does not provide an answer, it says it cannot confirm; it does not invent weights, dates, origins, or third sets of dimensions.
- Detailed mode: “详细讲讲 / 背景故事 / 尽量详尽” expands to 6–10 or 10–15 sentences using the structure 身份—发现—时代—细节—谜团—出处.

Strictly speaking this is a **knowledge-grounded docent assistant** implemented as a skill, not an autonomous agent: it does not plan tool use, browse the web, or keep long-term memory. The base model follows the skill's instructions and knowledge pack.

## Data sources

Every fact in the knowledge pack carries a source number; the full URLs are in `skills/relic-docent/references/knowledge/*.md`. Main websites:

**镶金兽首玛瑙杯**
- 陕西历史博物馆官网 — `https://www.sxhm.com/collections/detail/512.html`
- 陕西省文物局 — `https://wwj.shaanxi.gov.cn/wwsx/szjs/202406/t20240626_2334319.html`
- 新华社 / 人民网 — `http://world.people.com.cn/n1/2023/0515/c1002-32686348-16.html`
- 陕西历史博物馆英文页 — `https://en.sxhm.com/en/new/treasure/detail/18049.html`
- 山西省文物局 — `http://wwj.shanxi.gov.cn/gzdt/xydt/202511/t20251104_9989562.shtml`
- 央视新闻（新浪转载）— `https://news.sina.cn/znl/2026-08-20/detail-ininxqxx8875800.d.html`
- 山西省文物局（转西安博物院）— `http://wwj.shanxi.gov.cn/gzdt/xydt/202601/t20260114_10039720.shtml`
- 中国新闻网 / 中国网（贺达炘专访）— `http://henan.china.com.cn/m/2022-10/19/content_42142586.html`
- 央视网（来源：广州日报）— `http://arts.cntv.cn/20120221/118135.shtml`

**盘口细颈淡黄色琉璃瓶**
- 陕西省文物局（法门寺博物馆）— `https://wwj.shaanxi.gov.cn/wwsx/szjs/202506/t20250619_3533612.html`
- 任新来《文博》2011 / 中国文物网 — `http://wenwuchina.com/a/19/87254.html`
- 中国新闻网（任新来访谈）— `https://k.sina.cn/article_1784473157_6a5ce64502002v946.html`
- 安家瑶 / 陕西省图书馆 — `https://sxlib.org.cn/dfzy/sxfjwhzybk/fjsdyyfms/yjwx_5255/201701/t20170122_623615.html`
- 央广网（法门寺地宫）— `https://www.cnr.cn/sxpd/sx/20240523/t20240523_526714897.shtml`

## Repository layout

```text
package.json          # DSH bundle manifest (dsh.bundle.patch)
cordis.patch.yml      # inserts the relic-docent-plugin row
index.js              # Host plugin: registers a bundled skill provider
skills/relic-docent/  # SKILL.md + references + assets
locale/               # zh/en plugin title & description
docs/DETAIL.md        # plugin detail page
icon.svg              # original plugin icon
NOTICE.md             # third-party image attribution
LICENSE               # MIT for code and original text
```

## Local development

From a checkout of this repository:

1. In DSH Plugins, add this directory, or run `plugin_manager` with `action: install_bundle` and the absolute directory as `target`.
2. In DSH, the bundle row id is `relic-docent-plugin`; the skill provider name is `relic-docent`.
3. Edit `skills/relic-docent/` and reload the skill; the provider reads `SKILL.md` and references at load time. If you change `index.js`, restart DSH (the JavaScript module generation is cached).

## Limitations

- The skill intentionally answers only about the two artifacts and directly related background. Other artifacts are out of scope.
- It does not browse the web. Some source conflicts (e.g., 5.6 vs 5.9 cm; glass origin/date) are disclosed, not resolved.
- Weight data is not provided by the museum pages; the skill refuses to invent it.
- Images under `skills/relic-docent/assets/` are third-party museum/文物局 images; see `NOTICE.md`. They are not covered by the MIT license. For a fully open-licensed redistribution, remove or replace them.
- This repository is a DSH plugin, not a submission to 豆包/千问/DeepSeek web agent platforms. For the course's “publish + experience link” step, use the platform release pack if available, or deploy the separate web UI.

## License

Code and original text: MIT (see `LICENSE`). Third-party images: see `NOTICE.md`.
