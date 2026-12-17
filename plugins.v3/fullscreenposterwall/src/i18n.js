// 插件前端展示文案多语言：译文表见插件目录 i18n.json（中文原文为键）。
// 运行时读宿主写入 localStorage 的 MP_LOCALE，对渲染出的文本节点与
// placeholder/title/aria-label/alt 属性做精确匹配替换；含 {} 的键按
// 占位符模式匹配并按序填充。中文 locale、未命中时保留原文。
// 只改展示文本，不碰输入值、配置值与存储枚举。
import messages from '../i18n.json'

const ATTRS = ['placeholder', 'title', 'aria-label', 'alt']

function resolveTable() {
  let locale = ''
  try {
    locale = window.localStorage.getItem('MP_LOCALE') || ''
  } catch {
    return null
  }
  if (!locale || locale.startsWith('zh')) return null
  if (messages[locale]) return messages[locale]
  if (locale.startsWith('vi')) return messages['vi-VN'] || null
  if (locale.startsWith('en')) return messages['en-US'] || null
  return null
}

const table = resolveTable()

const patterns = table
  ? Object.keys(table)
      .filter(key => key.includes('{}'))
      .sort((a, b) => b.length - a.length)
      .map(key => ({
        re: new RegExp(
          '^' +
            key
              .split('{}')
              .map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
              .join('(.+?)') +
            '$',
        ),
        target: table[key],
      }))
  : []

function translate(core) {
  if (!core) return null
  const exact = table[core]
  if (exact !== undefined) return exact
  const collapsed = core.replace(/\s+/g, ' ')
  if (collapsed !== core && table[collapsed] !== undefined) {
    return table[collapsed]
  }
  for (const { re, target } of patterns) {
    const m = re.exec(core)
    if (m) {
      let i = 0
      return target.replace(/\{\}/g, () => m[++i] ?? '')
    }
  }
  return null
}

function translateText(node) {
  const raw = node.nodeValue
  if (!raw || !/[\u4e00-\u9fff]/.test(raw)) return
  const lead = raw.match(/^\s*/)[0]
  const trail = raw.match(/\s*$/)[0]
  const core = raw.slice(lead.length, raw.length - trail.length)
  const hit = translate(core)
  if (hit !== null && hit !== core) node.nodeValue = lead + hit + trail
}

function translateAttrs(el) {
  for (const attr of ATTRS) {
    const val = el.getAttribute?.(attr)
    if (val && /[\u4e00-\u9fff]/.test(val)) {
      const hit = translate(val.trim())
      if (hit !== null && hit !== val) el.setAttribute(attr, hit)
    }
  }
}

function walk(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateText(root)
    return
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return
  translateAttrs(root)
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const texts = []
  while (walker.nextNode()) texts.push(walker.currentNode)
  texts.forEach(translateText)
  root.querySelectorAll?.('[placeholder],[title],[aria-label],[alt]').forEach(translateAttrs)
}

if (table && typeof document !== 'undefined') {
  const start = () => {
    walk(document.body)
    new MutationObserver(mutations => {
      for (const m of mutations) {
        if (m.type === 'characterData') translateText(m.target)
        else if (m.type === 'attributes') translateAttrs(m.target)
        else m.addedNodes.forEach(walk)
      }
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    })
  }
  if (document.body) start()
  else document.addEventListener('DOMContentLoaded', start)
}

export {}
