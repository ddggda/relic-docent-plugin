/**
 * Bundled relic-docent skill provider.
 *
 * The package ships the skill folder under `skills/relic-docent/`; this Host
 * plugin exposes it through the `ctx.skills` registry so every session in the
 * profile can discover and load it, independent of the session workspace.
 */

import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const PROVIDER_NAME = 'relic-docent'
const SKILL_BODY_URL = new URL('./skills/relic-docent/SKILL.md', import.meta.url)
const RESOURCE_BASE = {
  kind: 'directory',
  path: fileURLToPath(new URL('./skills/relic-docent/', import.meta.url)),
}
const DESCRIPTION = '『远方来器』唐代文物智能体：以镶金兽首玛瑙杯、盘口细颈淡黄色琉璃瓶为知识库，扮演博物馆讲解员回答观众问题；也能按作业要求复现搭建、两轮测试、改进分析与课堂演示。用户提到这两件藏品、文物讲解员、文物智能体制作/测试/演示时使用。'
const WHEN_TO_USE = '用户询问镶金兽首玛瑙杯或盘口细颈淡黄色琉璃瓶；要求以讲解员身份答题；要求复现/改进文物智能体、做测试或准备演示时。'
const CANDIDATE = {
  name: 'relic-docent',
  description: DESCRIPTION,
  whenToUse: WHEN_TO_USE,
  invocation: { modelInvocable: true, userInvocable: true },
  provider: PROVIDER_NAME,
  source: 'bundled',
  resourceBase: RESOURCE_BASE,
  rank: 600,
  locator: SKILL_BODY_URL,
}

function stripFrontmatter(text) {
  if (!text.startsWith('---')) return text
  const end = text.indexOf('\n---', 3)
  if (end === -1) return text
  const after = text.indexOf('\n', end + 4)
  return after === -1 ? '' : text.slice(after + 1)
}

const provider = {
  name: PROVIDER_NAME,
  list: () => Promise.resolve([CANDIDATE]),
  async get() {
    const raw = await readFile(SKILL_BODY_URL, 'utf8')
    return {
      name: CANDIDATE.name,
      description: CANDIDATE.description,
      whenToUse: CANDIDATE.whenToUse,
      invocation: CANDIDATE.invocation,
      provider: CANDIDATE.provider,
      source: CANDIDATE.source,
      resourceBase: RESOURCE_BASE,
      content: stripFrontmatter(raw),
    }
  },
}

/** Cordis plugin name. */
export const name = 'relic-docent-plugin'
/** Required service: the skill registry. */
export const inject = ['skills']

/** Register the bundled relic-docent provider on `ctx.skills`. */
export function apply(ctx) {
  ctx.skills.registerProvider(() => provider)
}
