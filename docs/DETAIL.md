# Relic docent skill

Registers the bundled **relic-docent** skill for every session in this profile.

## Install from GitHub

In DSH: **Plugins → Add plugin** and enter:

```text
github:ddggda/relic-docent-plugin
```

Or pin a commit:

```text
github:ddggda/relic-docent-plugin#<full-commit-sha>
```

The bundle row id is `relic-docent-plugin`; the skill provider name is `relic-docent`. If the current profile already has the linked local copy of `@local/relic-docent-plugin`, remove it first (or use a fresh profile) before installing the GitHub copy.

## What it does

- Adds a bundled skill provider named `relic-docent` on `ctx.skills`.
- The skill becomes discoverable from any workspace, without copying files into each project.
- The skill contains the four-artifact knowledge pack (镶金兽首玛瑙杯, 盘口细颈淡黄色琉璃瓶, 三彩载乐骆驼俑, 鎏金仕女狩猎纹八瓣银杯), background stories (何家村窖藏, 法门寺地宫, 来通, 丝路, 唐三彩, 粟特带把杯), 82 visitor FAQs, 30s/1min/3min narratives, answering rules, 40 regression questions, two-round test records, a demo script, and the assignment playbook.
- The skill body and its references are read from this package's `skills/relic-docent/` directory.
- It is a knowledge-grounded docent assistant, not an autonomous agent: it does not plan tool use or keep long-term memory; the base model is constrained by the skill's instructions, knowledge pack, and refusal rules.

## How to use

In a new session, ask:

> 用 relic-docent 讲解模式，介绍一下镶金兽首玛瑙杯。

Or ask a direct question about either artifact. The skill is also available for reproduction:

> 用 relic-docent 复现模式，给我两轮测试结果。

## Precedence and limitations

- The bundled provider is registered at rank 600. A project-level skill at `<workspace>/.dsh/skills/relic-docent/` or a user-level skill at `$DSH_HOME/skills/relic-docent/` can shadow it (ranks 100 and 400). Remove or rename those duplicates if you want this plugin to be the only source.
- The skill answers only about the four artifacts and only from its bundled materials. It intentionally says it cannot confirm unsupported dimensions, weights, or origins.r origins.
- The image assets are from museum or cultural-heritage official pages, for course/demo use; they are not open-license.
- If the skill content changes, update `skills/relic-docent/` in this package and reinstall/re-enable the bundle; the Host module generation is cached until restart for an already-installed package.
