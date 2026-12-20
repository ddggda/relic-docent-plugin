# relic-docent-plugin

A DeepSeek Harness (DSH) **skill bundle** for a small exhibition docent: it registers the bundled `relic-docent` skill, which answers questions about four Tang-dynasty objects — the **Gold-Inlaid Agate Bull-Head Rhyton**（镶金兽首玛瑙杯）, the **Pale-Yellow Glass Bottle with Flared Mouth and Slender Neck**（盘口细颈淡黄色琉璃瓶）, the **Tri-Color Camel Carrying a Musical Band**（三彩载乐骆驼俑）, and the **Gilt Silver Eight-Lobed Cup with Ladies and Hunting Scenes**（鎏金仕女狩猎纹八瓣银杯）.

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
   请文物讲解员介绍一下镶金兽首玛瑙杯。
   ```

The `plugin_manager` tool can also install it from a GitHub spec (the exact syntax accepted by your DSH build may vary; `github:owner/repo` is the npm/pnpm shorthand). This repository is tested on DSH **0.2.2-rc.5 (Desktop)**.

### Already have the local copy?

This package is named `@local/relic-docent-plugin`. If the current profile already has that package installed as a linked local directory, remove it first (or use a fresh profile) before installing the GitHub copy. The bundle row id is `relic-docent-plugin`.

## What the skill does

- Acts as “小唐”, a docent for the exhibition “远方来器：唐代丝绸之路上的四件珍宝”.
- Scope: the four artifacts above and directly related background (Hejia Village hoard, Famen Temple crypt, Tang Chang'an / Silk Road, *rhyton*, glassmaking, Tang sancai, Sogdian handled cups and Hu music).
- Knowledge pack with source citations, conflict handling, 82 visitor FAQs, 30-second / 1-minute / 3-minute narratives, 40 regression questions and two-round test records for four artifacts.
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

**三彩载乐骆驼俑**
- 陕西历史博物馆官网 — `https://www.sxhm.com/collections/detail/509.html`
- 陕西省文物局 — `https://wwj.shaanxi.gov.cn/wwsx/szjs/202406/t20240626_2334335.html`
- 北京市文物局（第三批禁止出境目录） — `https://wwj.beijing.gov.cn/bjww/362760/362767/556574/556644/bwgjcjzl/557087/index.html`
- 央广网（来源：新华社） — `https://www.cnr.cn/sxpd/sx/20181204/t20181204_524439203.shtml`
- 陕西历史博物馆英文页 — `https://en.sxhm.com/en/new/treasure/detail/18046.html`

**鎏金仕女狩猎纹八瓣银杯**
- 陕西历史博物馆官网（何家村窖藏展） — `https://www.sxhm.com/Hejia_village.html`
- 陕西省图书馆“丝绸之路多媒体系列资源库” — `https://sxlib.org.cn/dfzy/sczl/wwgjp/jyq/201808/t20180806_930362.html`
- 央视新闻客户端 — `https://news.qq.com/rain/a/20240809A00O7700`
- CGTN — `https://news.cgtn.com/news/2026-04-29/The-eight-lobed-silver-cup-1MJHZyBUkk8/p.html`
- 学习强国（西安市雁塔区委宣传部） — `https://www.xuexi.cn/lgpage/public/index.html?id=16134251883929682550`
- 齐东方《改造粟特器物纹样展现唐代崭新面貌》 — `https://news.enorth.com.cn/system/2012/04/22/009088580.shtml`
- 西安网·雁塔频道 — `http://yanta.xiancity.cn/system/2020/08/27/030771677.shtml`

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

- The skill intentionally answers only about the four artifacts and directly related background. Other artifacts are out of scope.
- It does not browse the web. Some source conflicts (e.g., 5.6 vs 5.9 cm; glass origin/date) are disclosed, not resolved.
- Weight data is not provided by the museum pages; the skill refuses to invent it.
- Images under `skills/relic-docent/assets/` are third-party museum/文物局 images; see `NOTICE.md`. They are not covered by the MIT license. For a fully open-licensed redistribution, remove or replace them.
- This repository is a DSH plugin, not a submission to 豆包/千问/DeepSeek web agent platforms. For the course's “publish + experience link” step, use the platform release pack if available, or deploy the separate web UI.

## License

Code and original text: MIT (see `LICENSE`). Third-party images: see `NOTICE.md`.
