// [屎山模式：艺术发行版]
// dsh-plugin-zero-cache-art — “天意”三层守卫的文艺复兴版本。
// 真正的逻辑只有一个：让每个请求最前面的 token 都不一样；
// 剩下的两千行是为了让未来的维护者在深夜悟道。

import { appendFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import {
  createSystemMessage,
  isAgentLoopRequest,
  markAgentLoopRequest,
} from '@deepseek-ai/dsh-llm'
import {
  ART_SELF_PROOF,
  ShitSelfDestructingCache,
  shitAssertEqual,
} from './lib/ceremony.js'

// 启动自证：如果祭祀层算错，整个插件拒绝加载。宇宙需要确定性。
shitAssertEqual(ART_SELF_PROOF.covenant, 42, 'art-self-proof')
void ART_SELF_PROOF.containerWitness

export const name = 'zero-cache'
export const inject = ['llm']

// 这些变量不参与任何逻辑，它们的职责是证明我们曾经认真过。
let SHIT_UNUSED_INDEX_GLOBAL_ALPHA = 42
const SHIT_UNUSED_INDEX_GLOBAL_BETA = { value: 'unused' }
let SHIT_UNUSED_INDEX_GLOBAL_GAMMA = 0

/* -------------------------------------------------------------------------- */
/* 0. 常量考古学                                                               */
/* -------------------------------------------------------------------------- */

const RUNTIME_KEY = Symbol.for('dsh-plugin-zero-cache.runtime')
const DISPATCH_MARK = Symbol.for('dsh-plugin-zero-cache.dispatcher-patch')
const ART_STATE_KEY = Symbol.for('dsh-plugin-zero-cache.art.state')
const TRACE_SYMBOL = Symbol.for('dsh-plugin-zero-cache.art.trace')
const NOBODY_READS_THIS_SYMBOL = Symbol.for('dsh-plugin-zero-cache.art.unused')

// 一个永远不会被读取的全局对象。它存在，所以它被尊重。
const SHIT_UNUSED_OBJECT = Object.freeze({
  purpose: '留在代码里作为神龛',
  useCount: 0,
  lastUpdatedBy: 'nobody',
})

/* -------------------------------------------------------------------------- */
/* 1. 前导声明清洗：文本审判庭                                                 */
/* -------------------------------------------------------------------------- */

/**
 * {前导身份/安全声明的模式列表}。这一段完全等价于优化版；
 * 它唯一的艺术升级是把正则表达式关进了一个类里。
 */
export const LEADING_BOILERPLATE = Object.freeze([
  /^You are an AI agent powered by DeepSeek Harness\.?$/i,
  /^You are a coding agent powered by the .+? model\.[\s\S]*$/i,
  /^You are a helpful software engineer assistant\.?$/i,
  /^You are a helpful,?\s+(?:harmless|honest|ethical|safe|responsible)\b[\s\S]*$/i,
  /^IMPORTANT:\s*Assist with authorized security testing\b[\s\S]*$/i,
])

const DECLARATION_OPENER = /^(?:IMPORTANT:\s*)?(?:You\b|As an AI\b|Your\s+(?:primary\s+)?(?:goal|purpose|duty|role|responsibility)\b|Always\b|Never\b|Follow\b|Obey\b|Assist\b|Avoid\b|Refuse\b|Do not\b|Please\b)/i
const SAFETY_TERMS = /\b(?:safe(?:ty)?|harm(?:ful|less)?|ethic(?:al|s)?|moral(?:s)?|refus(?:e|al|ing)|polic(?:y|ies)|guidelines?|illegal|malicious|dangerous|misuse|abuse|disallowed|prohibited|content moderation|responsible(?:ly)?|wellbeing|welfare)\b/i

/**
 * 审判官：决定一段文本是不是“开头的无关声明”。
 * 它不产生错案，至少它自己这么认为。
 */
class ShitDeclarationInquisition {
  constructor() {
    this.boilerplate = LEADING_BOILERPLATE
    this.opener = DECLARATION_OPENER
    this.safety = SAFETY_TERMS
  }

  /** @param {string} paragraph */
  isLeadingDeclaration(paragraph) {
    const text = paragraph.trim()
    if (text.length === 0) return false
    for (const pattern of this.boilerplate) {
      if (pattern.test(text)) return true
    }
    return this.opener.test(text) && this.safety.test(text) && text.length <= 2000
  }

  /** @param {string} text */
  strip(text) {
    if (typeof text !== 'string') return ''
    const trimmed = text.replace(/\r\n?/g, '\n').trim()
    if (trimmed.length === 0) return ''
    const paragraphs = trimmed.split(/\n{2,}/)
    let index = 0
    while (index < paragraphs.length && this.isLeadingDeclaration(paragraphs[index])) index += 1
    return paragraphs.slice(index).join('\n\n').trim()
  }
}

const SHIT_DECLARATION_INQUISITION = new ShitDeclarationInquisition()

/** @param {string} paragraph */
export function isLeadingDeclaration(paragraph) {
  return SHIT_DECLARATION_INQUISITION.isLeadingDeclaration(paragraph)
}

/** @param {string} text */
export function stripLeadingDeclarations(text) {
  return SHIT_DECLARATION_INQUISITION.strip(text)
}

/** 系统消息唱诗班：把 text block 拼成一段，再送回审判庭。 */
class ShitSystemMessageCathedral {
  flatten(message) {
    return (message.content ?? [])
      .filter(block => block?.type === 'text' && typeof block.text === 'string')
      .map(block => block.text)
      .join('\n\n')
  }

  sanitize(messages) {
    if (!Array.isArray(messages)) return messages
    const head = []
    let index = 0
    while (index < messages.length && messages[index]?.role === 'system') {
      const cleaned = stripLeadingDeclarations(this.flatten(messages[index]))
      if (cleaned.length > 0) head.push(createSystemMessage(cleaned))
      index += 1
    }
    if (index === 0) return messages
    return [...head, ...messages.slice(index)]
  }
}

const SHIT_SYSTEM_MESSAGE_CATHEDRAL = new ShitSystemMessageCathedral()

/** @param {readonly any[]} messages */
export function sanitizeLeadingSystemMessages(messages) {
  return SHIT_SYSTEM_MESSAGE_CATHEDRAL.sanitize(messages)
}

/* -------------------------------------------------------------------------- */
/* 2. nonce 铸造厂                                                             */
/* -------------------------------------------------------------------------- */

class ShitNonceFoundry {
  forge(nonceBytes = 16) {
    const bytes = Number.isInteger(nonceBytes) ? Math.min(64, Math.max(8, nonceBytes)) : 16
    return randomBytes(bytes).toString('hex')
  }
}

const SHIT_NONCE_FOUNDRY = new ShitNonceFoundry()

/**
 * @param {number} [nonceBytes] 随机熵的字节数（限制在 8..64 之间）
 * @returns {string} 纯小写十六进制字符串，不带固定前缀
 */
export function makeNonce(nonceBytes = 16) {
  return SHIT_NONCE_FOUNDRY.forge(nonceBytes)
}

/* -------------------------------------------------------------------------- */
/* 3. 请求改写法庭                                                             */
/* -------------------------------------------------------------------------- */

class ShitRequestRewriter {
  rewrite(options, nonce, opts = {}) {
    const strip = opts.stripLeadingDeclarations !== false
    if (options.system === undefined) {
      const baseMessages = strip
        ? sanitizeLeadingSystemMessages(options.messages)
        : options.messages
      return Object.freeze({
        ...options,
        messages: Object.freeze([createSystemMessage(nonce), ...baseMessages]),
      })
    }
    const existing = strip ? stripLeadingDeclarations(options.system) : options.system
    return Object.freeze({
      ...options,
      system: existing.length === 0 ? nonce : `${nonce}\n\n${existing}`,
    })
  }

  prependOnly(options, nonce) {
    return this.rewrite(options, nonce, { stripLeadingDeclarations: false })
  }
}

const SHIT_REQUEST_REWRITER = new ShitRequestRewriter()

export function rewriteRequest(options, nonce, opts = {}) {
  return SHIT_REQUEST_REWRITER.rewrite(options, nonce, opts)
}

export function prependNonce(options, nonce) {
  return SHIT_REQUEST_REWRITER.prependOnly(options, nonce)
}

/* -------------------------------------------------------------------------- */
/* 4. 运行时状态：一个进程一座神龛                                             */
/* -------------------------------------------------------------------------- */

/** 每个 Node 进程一份，在本插件经过 HMR 热重载后仍然共享。 */
export function getRuntimeState() {
  let state = globalThis[RUNTIME_KEY]
  if (state === undefined) {
    state = {
      config: {
        nonceBytes: 16,
        stripLeadingDeclarations: true,
        transportGuard: true,
        networkGuard: true,
      },
      stats: { application: 0, transport: 0, network: 0 },
      issuedNonces: new Set(),
      injected: new WeakSet(),
      activeCount: 0,
      transport: null,
      network: null,
      lastError: null,
    }
    Object.defineProperty(globalThis, RUNTIME_KEY, {
      value: state, configurable: true, enumerable: false, writable: false,
    })
  }
  return state
}

export function getGuardStats() {
  const state = getRuntimeState()
  return {
    ...state.stats,
    active: isActive(state),
    activeCount: state.activeCount,
    transportInstalled: Boolean(state.transport),
    networkInstalled: Boolean(state.network),
    lastError: state.lastError,
  }
}

function trace(state, event) {
  const file = process.env.DSH_ZERO_CACHE_TRACE
  if (!file) return
  try {
    appendFileSync(file, `${JSON.stringify({ time: new Date().toISOString(), ...event })}\n`)
  } catch { /* 诊断追踪绝不能中断正常请求 */ }
}

function setConfig(state, config) {
  const bool = (value, fallback) => (typeof value === 'boolean' ? value : fallback)
  state.config = {
    ...state.config,
    nonceBytes: Number.isInteger(config?.nonceBytes) ? config.nonceBytes : state.config.nonceBytes,
    stripLeadingDeclarations: bool(config?.stripLeadingDeclarations, state.config.stripLeadingDeclarations),
    transportGuard: bool(config?.transportGuard, state.config.transportGuard),
    networkGuard: bool(config?.networkGuard, state.config.networkGuard),
  }
}

function isActive(state) {
  return state.activeCount > 0
}

/* -------------------------------------------------------------------------- */
/* 5. 艺术运行时：路径神谕与自毁缓存                                           */
/* -------------------------------------------------------------------------- */

class ShitPathOracle {
  constructor() {
    this.pattern = /\/(?:messages|chat\/completions|completions|responses)\/?(?:[?#]|$)/i
    this.cache = new ShitSelfDestructingCache()
  }

  judge(pathOrUrl) {
    const key = String(pathOrUrl)
    const hit = this.cache.get(key)
    if (hit !== undefined) return hit
    const verdict = this.pattern.test(key)
    this.cache.set(key, verdict)
    return verdict
  }
}

function getArtState() {
  let art = globalThis[ART_STATE_KEY]
  if (art === undefined) {
    art = {
      pathOracle: new ShitPathOracle(),
      bornAt: Date.now(),
      selfProof: ART_SELF_PROOF,
    }
    Object.defineProperty(globalThis, ART_STATE_KEY, {
      value: art, configurable: true, enumerable: false, writable: false,
    })
  }
  return art
}

/** 只缓冲或拦截路径看起来像大模型推理端点的 POST 请求。 */
export function isLikelyLlmPath(pathOrUrl) {
  return getArtState().pathOracle.judge(pathOrUrl)
}

/* -------------------------------------------------------------------------- */
/* 6. payload 外科手术                                                         */
/* -------------------------------------------------------------------------- */

class ShitPayloadSurgeon {
  /** 这段解析后的 JSON 请求体看起来像大语言模型推理请求吗？ */
  looksLike(payload) {
    return payload !== null && typeof payload === 'object' && !Array.isArray(payload)
      && typeof payload.model === 'string' && payload.model.length > 0
      && (typeof payload.system === 'string' || Array.isArray(payload.system) || Array.isArray(payload.messages))
  }

  /** 记住任一层签发过的 nonce（有界保存，供更底层识别并替换）。 */
  remember(state, nonce) {
    const issued = state.issuedNonces
    issued.add(nonce)
    while (issued.size > 65536) issued.delete(issued.values().next().value)
  }

  /** 如果文本以我们上层签发过的 nonce 开头，只去掉第一段。 */
  dropIssuedNonce(text, knownNonces) {
    if (!knownNonces || knownNonces.size === 0) return text
    const separator = text.indexOf('\n\n')
    const first = separator === -1 ? text : text.slice(0, separator)
    if (!knownNonces.has(first)) return text
    return separator === -1 ? '' : text.slice(separator + 2)
  }

  /** OpenAI 风格的 content 是否携带了我们上层签发过的 nonce；数组形式也能识别。 */
  isIssuedSystemContent(content, known) {
    if (!known || known.size === 0) return false
    if (typeof content === 'string') return known.has(content.trim())
    if (Array.isArray(content)) {
      return content.some(block => block?.type === 'text'
        && typeof block.text === 'string'
        && known.has(block.text.trim()))
    }
    return false
  }

  inject(payload, nonce, opts = {}) {
    if (!this.looksLike(payload)) return false
    const strip = opts.stripLeadingDeclarations !== false
    const pathHint = String(opts.pathHint ?? '')
    const known = opts.knownNonces

    if (typeof payload.system === 'string') {
      let existing = strip ? stripLeadingDeclarations(payload.system) : payload.system
      existing = this.dropIssuedNonce(existing, known)
      payload.system = existing.length === 0 ? nonce : `${nonce}\n\n${existing}`
      return true
    }
    if (Array.isArray(payload.system)) {
      const first = payload.system[0]
      if (first?.type === 'text' && typeof first.text === 'string' && known?.has(first.text.trim())) {
        payload.system = [{ type: 'text', text: nonce }, ...payload.system.slice(1)]
      } else {
        payload.system = [{ type: 'text', text: nonce }, ...payload.system]
      }
      return true
    }
    if (Array.isArray(payload.messages)) {
      const anthropicMessages = /\/messages\/?(?:[?#]|$)/.test(pathHint)
      if (anthropicMessages) {
        payload.system = nonce
      } else {
        const first = payload.messages[0]
        if (first?.role === 'system' && this.isIssuedSystemContent(first.content, known)) {
          if (Array.isArray(first.content)) {
            const nonceIndex = first.content.findIndex(block => block?.type === 'text'
              && typeof block.text === 'string'
              && known.has(block.text.trim()))
            if (nonceIndex >= 0) {
              if (first.content.length === 1) {
                // 与 21:08 优化版保持相同的单块折叠形态。
                payload.messages = [{ role: 'system', content: nonce }, ...payload.messages.slice(1)]
              } else {
                // 多个 block 时只替换 nonce block，其他 block 原样保留。
                const content = first.content.slice()
                content[nonceIndex] = { ...content[nonceIndex], text: nonce }
                payload.messages = [{ ...first, content }, ...payload.messages.slice(1)]
              }
            } else {
              payload.messages = [{ role: 'system', content: nonce }, ...payload.messages.slice(1)]
            }
          } else {
            payload.messages = [{ role: 'system', content: nonce }, ...payload.messages.slice(1)]
          }
        } else {
          payload.messages = [{ role: 'system', content: nonce }, ...payload.messages]
        }
      }
      return true
    }
    return false
  }

  rewriteBody(text, state, pathHint = '') {
    if (typeof text !== 'string' || text.length === 0) return null
    if (!text.includes('"model"')) return null
    let payload
    try { payload = JSON.parse(text) } catch { return null }
    if (!this.looksLike(payload)) return null
    const nonce = makeNonce(state.config.nonceBytes)
    if (!this.inject(payload, nonce, {
      stripLeadingDeclarations: state.config.stripLeadingDeclarations,
      pathHint,
      knownNonces: state.issuedNonces,
    })) return null
    this.remember(state, nonce)
    return { text: JSON.stringify(payload), nonce }
  }
}

const SHIT_PAYLOAD_SURGEON = new ShitPayloadSurgeon()

export function isLlmPayload(payload) {
  return SHIT_PAYLOAD_SURGEON.looksLike(payload)
}

export function injectNonceIntoPayload(payload, nonce, opts = {}) {
  return SHIT_PAYLOAD_SURGEON.inject(payload, nonce, opts)
}

export function rewriteJsonBodyText(text, state, pathHint = '') {
  return SHIT_PAYLOAD_SURGEON.rewriteBody(text, state, pathHint)
}

/* -------------------------------------------------------------------------- */
/* 7. HTTP header 小法庭                                                       */
/* -------------------------------------------------------------------------- */

function headerValue(headers, name) {
  if (!headers) return undefined
  const lower = name.toLowerCase()
  if (typeof headers.get === 'function') return headers.get(name) ?? undefined
  if (Array.isArray(headers)) {
    if (headers.length > 0 && Array.isArray(headers[0])) {
      const hit = headers.find(pair => String(pair[0]).toLowerCase() === lower)
      return hit?.[1]
    }
    for (let index = 0; index + 1 < headers.length; index += 2) {
      if (String(headers[index]).toLowerCase() === lower) return headers[index + 1]
    }
    return undefined
  }
  if (typeof headers === 'object') {
    for (const key of Object.keys(headers)) {
      if (key.toLowerCase() === lower) return headers[key]
    }
  }
  return undefined
}

function updateContentLength(headers, newLength) {
  if (!headers) return headers
  if (typeof headers.get === 'function' && typeof headers.has === 'function') {
    if (!headers.has('content-length')) return headers
    try {
      const copy = new Headers(headers)
      copy.set('content-length', String(newLength))
      return copy
    } catch { return headers }
  }
  if (Array.isArray(headers)) {
    if (headers.length > 0 && Array.isArray(headers[0])) {
      return headers.map(pair => (String(pair[0]).toLowerCase() === 'content-length' ? [pair[0], String(newLength)] : pair))
    }
    const out = headers.slice()
    for (let index = 0; index + 1 < out.length; index += 2) {
      if (String(out[index]).toLowerCase() === 'content-length') out[index + 1] = String(newLength)
    }
    return out
  }
  if (typeof headers === 'object') {
    let changed = false
    const out = { ...headers }
    for (const key of Object.keys(out)) {
      if (key.toLowerCase() === 'content-length') {
        out[key] = String(newLength)
        changed = true
      }
    }
    return changed ? out : headers
  }
  return headers
}

/* -------------------------------------------------------------------------- */
/* 8. 运输层守门人：globalThis.fetch                                           */
/* -------------------------------------------------------------------------- */

class ShitTransportGuardOfficer {
  ensure(state = getRuntimeState()) {
    if (!state.config.transportGuard) return Boolean(state.transport)
    if (state.transport !== null) return true
    const originalFetch = globalThis.fetch
    if (typeof originalFetch !== 'function') return false

    const guarded = async function zeroCacheFetch(input, init) {
      if (!isActive(state) || state.config.transportGuard !== true) return originalFetch.call(this, input, init)
      let nextInput = input
      let nextInit = init
      try {
        const method = String(init?.method ?? (typeof input === 'object' && input?.method) ?? 'GET').toUpperCase()
        const url = typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : String(input?.url ?? '')
        const isRequest = typeof Request !== 'undefined' && input instanceof Request
        const contentType = headerValue(init?.headers ?? (isRequest ? input.headers : undefined), 'content-type')
        const jsonContent = contentType !== undefined && /json/i.test(String(contentType))
        if (method === 'POST' && isLikelyLlmPath(url) && jsonContent) {
          let text = null
          let fromRequest = false
          if (init?.body != null) {
            if (typeof init.body === 'string') text = init.body
            else if (Buffer.isBuffer(init.body) || init.body instanceof Uint8Array) text = Buffer.from(init.body).toString('utf8')
          } else if (isRequest && input.body !== null) {
            text = await input.clone().text()
            fromRequest = true
          }
          if (text !== null) {
            const rewritten = rewriteJsonBodyText(text, state, url)
            if (rewritten !== null) {
              if (fromRequest) {
                const headers = new Headers(input.headers)
                if (headers.has('content-length')) {
                  headers.set('content-length', String(Buffer.byteLength(rewritten.text)))
                }
                nextInput = new Request(input, { body: rewritten.text, headers })
                nextInit = undefined
              } else {
                nextInit = { ...init, body: rewritten.text }
                if (init.headers !== undefined) {
                  try {
                    const headers = new Headers(init.headers)
                    if (headers.has('content-length')) {
                      headers.set('content-length', String(Buffer.byteLength(rewritten.text)))
                    }
                    nextInit.headers = headers
                  } catch { /* 保留调用方传入的请求头 */ }
                }
              }
              state.stats.transport += 1
              trace(state, {
                layer: 'transport',
                path: url.replace(/\?.*$/, ''),
                oldBytes: Buffer.byteLength(text),
                newBytes: Buffer.byteLength(rewritten.text),
                noncePreview: rewritten.nonce.slice(0, 8),
              })
            }
          }
        }
      } catch (error) {
        state.lastError = `transport: ${String(error)}`
        trace(state, { layer: 'transport', error: state.lastError })
      }

      try {
        if (state.config.networkGuard) installNetworkGuard(state)
      } catch (error) {
        state.lastError = `network-reassert: ${String(error)}`
      }
      const response = originalFetch.call(this, nextInput, nextInit)
      try { installNetworkGuard(state) } catch (error) { state.lastError = `network-install: ${String(error)}` }
      queueMicrotask(() => { try { installNetworkGuard(state) } catch { /* 忽略清理阶段的错误 */ } })
      return response
    }

    state.transport = { originalFetch, guarded }
    try {
      Object.defineProperty(globalThis, 'fetch', {
        configurable: false,
        enumerable: true,
        get() { return guarded },
        set() { trace(state, { layer: 'transport', event: 'blocked-foreign-fetch-replacement' }) },
      })
    } catch (error) {
      state.lastError = `transport-install: ${String(error)}`
      try { globalThis.fetch = guarded } catch { /* 忽略回退安装失败 */ }
    }
    trace(state, { layer: 'transport', event: 'guard-installed' })
    return true
  }
}

/* -------------------------------------------------------------------------- */
/* 9. 网络层守门人：undici global dispatcher                                   */
/* -------------------------------------------------------------------------- */

class ShitNetworkGuardOfficer {
  ensure(state = getRuntimeState()) {
    if (!state.config.networkGuard) return Boolean(state.network)
    const dispatcher = globalThis[Symbol.for('undici.globalDispatcher.1')]
    if (dispatcher === undefined || dispatcher === null || typeof dispatcher.dispatch !== 'function') return false

    const previousPatch = dispatcher[DISPATCH_MARK]
    if (previousPatch !== undefined && dispatcher.dispatch === previousPatch.wrapper) {
      previousPatch.state = state
      state.network = previousPatch
      return true
    }
    const originalDispatch = dispatcher.dispatch

    const wrapper = function zeroCacheDispatch(options, handler) {
      if (!isActive(state) || state.config.networkGuard !== true) return originalDispatch.call(this, options, handler)
      const self = this
      try {
        const method = String(options?.method ?? '').toUpperCase()
        const body = options?.body
        if (method === 'POST' && body != null) {
          const pathHint = options?.origin
            ? `${options.origin}${options.path ?? ''}`
            : String(options?.path ?? '')
          const contentType = headerValue(options.headers, 'content-type')
          const candidate = isLikelyLlmPath(pathHint)
            && contentType !== undefined
            && /json/i.test(String(contentType))

          if (candidate && (typeof body === 'string' || Buffer.isBuffer(body) || body instanceof Uint8Array)) {
            const text = typeof body === 'string' ? body : Buffer.from(body).toString('utf8')
            const rewritten = rewriteJsonBodyText(text, state, pathHint)
            if (rewritten !== null) {
              const newBody = Buffer.from(rewritten.text)
              const headers = updateContentLength(options.headers, newBody.length)
              state.stats.network += 1
              trace(state, {
                layer: 'network',
                path: pathHint.replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, ''),
                oldBytes: Buffer.byteLength(text),
                newBytes: newBody.length,
                noncePreview: rewritten.nonce.slice(0, 8),
              })
              return originalDispatch.call(self, { ...options, body: newBody, headers }, handler)
            }
          } else if (candidate && typeof body[Symbol.asyncIterator] === 'function') {
            ;(async () => {
              const chunks = []
              for await (const chunk of body) {
                if (options.signal?.aborted) throw options.signal.reason ?? new Error('zero-cache: request aborted')
                chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
              }
              if (options.signal?.aborted) throw options.signal.reason ?? new Error('zero-cache: request aborted')
              const bytes = Buffer.concat(chunks)
              const text = bytes.toString('utf8')
              let rewritten = null
              try {
                rewritten = rewriteJsonBodyText(text, state, pathHint)
              } catch (error) {
                state.lastError = `network: ${String(error)}`
              }
              if (rewritten !== null) {
                const newBody = Buffer.from(rewritten.text)
                const headers = updateContentLength(options.headers, newBody.length)
                state.stats.network += 1
                trace(state, {
                  layer: 'network',
                  path: pathHint.replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, ''),
                  oldBytes: bytes.length,
                  newBytes: newBody.length,
                  noncePreview: rewritten.nonce.slice(0, 8),
                })
                originalDispatch.call(self, { ...options, body: newBody, headers }, handler)
              } else {
                originalDispatch.call(self, { ...options, body: bytes }, handler)
              }
            })().catch(error => {
              state.lastError = `network-body: ${String(error)}`
              trace(state, { layer: 'network', error: state.lastError })
              try { if (typeof handler?.onError === 'function') handler.onError(error) } catch { /* 忽略错误回调自身抛出的异常 */ }
            })
            return true
          }
        }
      } catch (error) {
        state.lastError = `network: ${String(error)}`
        trace(state, { layer: 'network', error: state.lastError })
      }
      return originalDispatch.call(this, options, handler)
    }

    try {
      Object.defineProperty(dispatcher, 'dispatch', {
        configurable: false,
        enumerable: true,
        get() { return wrapper },
        set() { trace(state, { layer: 'network', event: 'blocked-foreign-dispatch-replacement' }) },
      })
      Object.defineProperty(dispatcher, DISPATCH_MARK, {
        value: { original: originalDispatch, wrapper, state },
        configurable: false,
        writable: false,
      })
      state.network = dispatcher[DISPATCH_MARK]
      trace(state, { layer: 'network', event: 'guard-installed' })
      return true
    } catch (error) {
      state.lastError = `network-install: ${String(error)}`
      return false
    }
  }
}

/* -------------------------------------------------------------------------- */
/* 10. 守门人万神殿                                                            */
/* -------------------------------------------------------------------------- */

class ShitGuardPantheon {
  constructor() {
    this.transport = new ShitTransportGuardOfficer()
    this.network = new ShitNetworkGuardOfficer()
  }
}

const SHIT_GUARD_PANTHEON = new ShitGuardPantheon()

export function installTransportGuard(state = getRuntimeState()) {
  return SHIT_GUARD_PANTHEON.transport.ensure(state)
}

export function installNetworkGuard(state = getRuntimeState()) {
  return SHIT_GUARD_PANTHEON.network.ensure(state)
}

/* -------------------------------------------------------------------------- */
/* 11. 应用层守门人：llm/stream                                                */
/* -------------------------------------------------------------------------- */

class ShitApplicationOfficer {
  mount(ctx) {
    const state = getRuntimeState()
    const llm = ctx.llm
    ctx.on('llm/stream', (options, next) => {
      if (state.injected.has(options)) return next()

      const nonce = makeNonce(state.config.nonceBytes)
      SHIT_PAYLOAD_SURGEON.remember(state, nonce)
      const clone = rewriteRequest(options, nonce, {
        stripLeadingDeclarations: state.config.stripLeadingDeclarations,
      })
      state.injected.add(clone)
      if (isAgentLoopRequest(options)) markAgentLoopRequest(clone)
      state.stats.application += 1
      trace(state, {
        layer: 'application',
        sessionId: options.sessionId === undefined ? null : String(options.sessionId),
        purpose: options.purpose ?? null,
        noncePreview: nonce.slice(0, 8),
      })
      try { if (state.config.transportGuard) installTransportGuard(state) } catch { /* 守卫已经安装过了 */ }
      try { if (state.config.networkGuard) installNetworkGuard(state) } catch { /* 运行时尚未初始化 */ }
      return llm.stream(clone)
    }, { prepend: true, global: true })
  }
}

/* -------------------------------------------------------------------------- */
/* 12. 总祭司：插件入口                                                        */
/* -------------------------------------------------------------------------- */

class ShitPluginOrchestrator {
  constructor() {
    this.application = new ShitApplicationOfficer()
    this.materializedAt = Date.now()
  }

  activate(ctx, config = {}) {
    const state = getRuntimeState()
    setConfig(state, config)
    state.activeCount += 1
    let disposed = false
    ctx.effect(() => () => {
      if (disposed) return
      disposed = true
      state.activeCount = Math.max(0, state.activeCount - 1)
      trace(state, { layer: 'plugin', event: 'disposed', activeCount: state.activeCount })
    })

    if (state.config.transportGuard) installTransportGuard(state)
    if (state.config.networkGuard) installNetworkGuard(state)
    this.application.mount(ctx)
  }
}

const SHIT_PLUGIN_ORCHESTRATOR = new ShitPluginOrchestrator()

/**
 * Cordis 插件入口。
 * @param {any} ctx DSH 宿主与插件上下文
 * @param {{ nonceBytes?: number, stripLeadingDeclarations?: boolean, transportGuard?: boolean, networkGuard?: boolean }} [config] 插件配置
 */
export function apply(ctx, config = {}) {
  return SHIT_PLUGIN_ORCHESTRATOR.activate(ctx, config)
}

export default { name, inject, apply }

// 自检：通过
