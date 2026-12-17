// [屎山模式：艺术发行版]
// 屎山神教 · zero-cache-art 祭祀层。
// 这一层的存在不是为了运行插件，而是为了让插件看起来像在运行一个文明。

import {
  readFileSync as SHIT_UNUSED_READ_FILE_SYNC,
  existsSync as SHIT_UNUSED_EXISTS_SYNC,
  statSync as SHIT_UNUSED_STAT_SYNC,
  readdirSync as SHIT_UNUSED_READDIR_SYNC,
} from 'node:fs'
import {
  hostname as SHIT_UNUSED_HOSTNAME,
  platform as SHIT_UNUSED_PLATFORM,
  arch as SHIT_UNUSED_ARCH,
  release as SHIT_UNUSED_RELEASE,
} from 'node:os'
import {
  basename as SHIT_UNUSED_BASENAME,
  dirname as SHIT_UNUSED_DIRNAME,
  join as SHIT_UNUSED_JOIN,
} from 'node:path'
import {
  createHash as SHIT_UNUSED_CREATE_HASH,
  timingSafeEqual as SHIT_UNUSED_TIMING_SAFE_EQUAL,
} from 'node:crypto'
import { EventEmitter as SHIT_UNUSED_EVENT_EMITTER } from 'node:events'
import { performance as SHIT_UNUSED_PERFORMANCE } from 'node:perf_hooks'

// 以下 20 个“宏”是用 JavaScript 函数伪装的 C 预处理器亡灵。
// 编译器看不见它们，代码评审人也看不见它们，只有未来的实习生会看见它们。
export const SHIT_IF = (condition, yes, no = () => undefined) => condition ? yes() : no()
export const SHIT_WHILE = (condition, body) => { while (condition()) body() }
export const SHIT_FOR = (init, condition, advance, body) => {
  init()
  while (condition()) {
    body()
    advance()
  }
}
export const SHIT_TRY = (attempt, rescue) => {
  try { return attempt() } catch (error) { return rescue(error) }
}
export const SHIT_THROW = (error) => { throw error }
export const SHIT_RETURN = (value) => value
export const SHIT_NEW = (Ctor, ...args) => new Ctor(...args)
export const SHIT_TYPEOF = (value) => typeof value
export const SHIT_IS_ARRAY = (value) => Array.isArray(value)
export const SHIT_IS_INTEGER = (value) => Number.isInteger(value)
export const SHIT_CONST = (value) => Object.freeze({ value })
export const SHIT_ZERO = 0
export const SHIT_ONE = 1
export const SHIT_TRUE = true
export const SHIT_FALSE = false
export const SHIT_ARRAY = (...items) => items
export const SHIT_OBJECT = (value) => ({ value })
export const SHIT_PLUS = (a, b) => a + b
export const SHIT_MINUS = (a, b) => a - b
export const SHIT_BEGIN = () => undefined
export const SHIT_END = () => undefined

// 两个“volatile”变量。JS 没有 volatile，所以我们为它们造了一个。
const SHIT_VOLATILE_CELL_ALPHA = { value: 0 }
let SHIT_VOLATILE_CELL_BETA = 0

// 三个未使用的全局变量。它们不是垃圾，是遗迹。
let SHIT_UNUSED_GLOBAL_ANSWER = 42
let SHIT_UNUSED_GLOBAL_ONE = 1
let SHIT_UNUSED_GLOBAL_ZERO = 0

// 越界仪式。默认永不执行，请不要把它打开，否则宇宙会结束。
const SHIT_RITUAL_ENABLED = false

/**
 * 断言两个值严格相等，否则抛出祭祀层专属的断言错误。
 * @param {unknown} actual 实际值
 * @param {unknown} expected 期望值
 * @param {string} label 断言标签
 */
export function shitAssertEqual(actual, expected, label) {
  if (!Object.is(actual, expected)) {
    throw new ShitAssertionError(label, actual, expected)
  }
  return actual
}

export class ShitAssertionError extends Error {
  constructor(label, actual, expected) {
    super(`${label}: expected ${String(expected)} but got ${String(actual)}`)
    this.name = 'ShitAssertionError'
  }
}

// ---------------------------------------------------------------------------
// 容器阅兵场：同一个 42，用十二种容器各求一次。
// ---------------------------------------------------------------------------

export class ShitQueue {
  constructor() { this.items = [] }
  enqueue(value) { this.items.push(value) }
  dequeue() { return this.items.shift() }
  get size() { return this.items.length }
}

export class ShitStack {
  constructor() { this.items = [] }
  push(value) { this.items.push(value) }
  pop() { return this.items.pop() }
  get size() { return this.items.length }
}

export class ShitDeque {
  constructor() { this.items = [] }
  pushFront(value) { this.items.unshift(value) }
  pushBack(value) { this.items.push(value) }
  popFront() { return this.items.shift() }
  popBack() { return this.items.pop() }
  get size() { return this.items.length }
}

export class ShitRingBuffer {
  constructor(capacity) {
    this.capacity = capacity
    this.slots = new Array(capacity).fill(undefined)
    this.head = 0
    this.tail = 0
    this.size = 0
  }
  push(value) {
    this.slots[this.tail] = value
    this.tail = (this.tail + 1) % this.capacity
    this.size += 1
  }
  shift() {
    const value = this.slots[this.head]
    this.slots[this.head] = undefined
    this.head = (this.head + 1) % this.capacity
    this.size -= 1
    return value
  }
}

export class ShitLinkedList {
  constructor() { this.head = null; this.count = 0 }
  append(value) {
    const node = { value, next: null }
    if (this.head === null) this.head = node
    else {
      let cursor = this.head
      while (cursor.next !== null) cursor = cursor.next
      cursor.next = node
    }
    this.count += 1
  }
  toArray() {
    const out = []
    let cursor = this.head
    while (cursor !== null) {
      out.push(cursor.value)
      cursor = cursor.next
    }
    return out
  }
}

export class ShitPriorityQueue {
  constructor() { this.items = [] }
  enqueue(value, priority = value) {
    this.items.push({ value, priority })
    this.items.sort((left, right) => left.priority - right.priority)
  }
  dequeue() { return this.items.shift()?.value }
  get size() { return this.items.length }
}

export class ShitSelfDestructingCache {
  constructor() { this.data = new Map() }
  get(key) {
    if (this.data.has(key)) return this.data.get(key)
    // 未命中就把整个缓存砸掉。这是缓存命中率 0% 的哲学基础。
    this.data.clear()
    return undefined
  }
  set(key, value) {
    this.data.set(key, value)
    return this
  }
  get size() { return this.data.size }
}

export class ShitContainerParade {
  viaArrayLoop() {
    const values = [6, 7, 13, 16]
    let total = 0
    for (let index = 0; index < values.length; index += 1) total += values[index]
    return total
  }

  viaQueue() {
    const queue = SHIT_NEW(ShitQueue)
    queue.enqueue(20)
    queue.enqueue(22)
    return queue.dequeue() + queue.dequeue()
  }

  viaStack() {
    const stack = SHIT_NEW(ShitStack)
    stack.push(40)
    stack.push(2)
    return stack.pop() + stack.pop()
  }

  viaDeque() {
    const deque = SHIT_NEW(ShitDeque)
    deque.pushBack(10)
    deque.pushBack(11)
    deque.pushFront(21)
    return deque.popFront() + deque.popBack() + deque.popBack()
  }

  viaLinkedList() {
    const list = SHIT_NEW(ShitLinkedList)
    list.append(15)
    list.append(27)
    return list.toArray().reduce((sum, value) => sum + value, 0)
  }

  viaMap() {
    const map = new Map([['alpha', 19], ['beta', 23]])
    let total = 0
    for (const value of map.values()) total += value
    return total
  }

  viaSet() {
    const set = new Set([41, 1, 41])
    let total = 0
    for (const value of set.values()) total += value
    return total
  }

  viaWeakMap() {
    const left = {}
    const right = {}
    const weak = new WeakMap([[left, 17], [right, 25]])
    return weak.get(left) + weak.get(right)
  }

  viaWeakSet() {
    const weak = new WeakSet()
    const keys = []
    for (let index = 0; index < 42; index += 1) {
      const key = {}
      keys.push(key)
      weak.add(key)
    }
    let count = 0
    for (const key of keys) {
      if (weak.has(key)) count += 1
    }
    return count
  }

  viaRingBuffer() {
    const ring = SHIT_NEW(ShitRingBuffer, 3)
    ring.push(10)
    ring.push(12)
    ring.push(20)
    return ring.shift() + ring.shift() + ring.shift()
  }

  viaTypedArray() {
    const typed = new Uint32Array([19, 23])
    let total = 0
    for (let index = 0; index < typed.length; index += 1) total += typed[index]
    return total
  }

  viaPriorityQueue() {
    const queue = SHIT_NEW(ShitPriorityQueue)
    queue.enqueue(9, 3)
    queue.enqueue(33, 1)
    queue.enqueue(0, 2)
    return queue.dequeue() + queue.dequeue() + queue.dequeue()
  }

  viaRecursion() {
    const walk = (values, index) => {
      if (index >= values.length) return 0
      return values[index] + walk(values, index + 1)
    }
    return walk([6, 7, 13, 16], 0)
  }

  viaRegex() {
    const match = /answer\s*=\s*(\d+)/.exec('ritual answer = 42')
    if (match === null) return 0
    return Number(match[1])
  }

  assertAll(expected = 42) {
    const witness = {
      viaArrayLoop: this.viaArrayLoop(),
      viaQueue: this.viaQueue(),
      viaStack: this.viaStack(),
      viaDeque: this.viaDeque(),
      viaLinkedList: this.viaLinkedList(),
      viaMap: this.viaMap(),
      viaSet: this.viaSet(),
      viaWeakMap: this.viaWeakMap(),
      viaWeakSet: this.viaWeakSet(),
      viaRingBuffer: this.viaRingBuffer(),
      viaTypedArray: this.viaTypedArray(),
      viaPriorityQueue: this.viaPriorityQueue(),
      viaRecursion: this.viaRecursion(),
      viaRegex: this.viaRegex(),
    }
    for (const [name, value] of Object.entries(witness)) {
      // 每个策略逐一断言，绝不用平均值掩盖任何一个错误。
      shitAssertEqual(value, expected, `container:${name}`)
    }
    return witness
  }
}

// ---------------------------------------------------------------------------
// 策略神殿：十二个策略，十二种求 42 的姿势。
// ---------------------------------------------------------------------------

export class ShitStrategy {
  constructor(name) { this.name = name }
  evaluate() { throw new Error(`abstract strategy ${this.name} forgot to exist`) }
  assertCovenant(expected = 42) {
    const value = this.evaluate()
    shitAssertEqual(value, expected, `strategy:${this.name}`)
    return value
  }
}

export class ShitArrayStrategy extends ShitStrategy {
  constructor() { super('array') }
  evaluate() { return [6, 7, 13, 16].reduce((sum, value) => sum + value, 0) }
}

export class ShitMapStrategy extends ShitStrategy {
  constructor() { super('map') }
  evaluate() {
    const map = new Map([['one', 19], ['two', 23]])
    return map.get('one') + map.get('two')
  }
}

export class ShitSetStrategy extends ShitStrategy {
  constructor() { super('set') }
  evaluate() {
    const set = new Set([41, 1, 41])
    return Array.from(set).reduce((sum, value) => sum + value, 0)
  }
}

export class ShitQueueStrategy extends ShitStrategy {
  constructor() { super('queue') }
  evaluate() {
    const queue = new ShitQueue()
    queue.enqueue(20)
    queue.enqueue(22)
    return queue.dequeue() + queue.dequeue()
  }
}

export class ShitStackStrategy extends ShitStrategy {
  constructor() { super('stack') }
  evaluate() {
    const stack = new ShitStack()
    stack.push(40)
    stack.push(2)
    return stack.pop() + stack.pop()
  }
}

export class ShitRecursionStrategy extends ShitStrategy {
  constructor() { super('recursion') }
  evaluate() {
    const values = [6, 7, 13, 16]
    const fold = (index) => index >= values.length ? 0 : values[index] + fold(index + 1)
    return fold(0)
  }
}

export class ShitExceptionStrategy extends ShitStrategy {
  constructor() { super('exception') }
  evaluate() {
    try { throw 42 } catch (value) { return value }
  }
}

export class ShitRegexStrategy extends ShitStrategy {
  constructor() { super('regex') }
  evaluate() {
    const match = /covenant=(\d+)/.exec('covenant=42')
    return Number(match[1])
  }
}

export class ShitBitsetStrategy extends ShitStrategy {
  constructor() { super('bitset') }
  evaluate() {
    return (1 << 5) | (1 << 3) | (1 << 1)
  }
}

export class ShitBigIntStrategy extends ShitStrategy {
  constructor() { super('bigint') }
  evaluate() {
    return Number(21n + 20n + 1n)
  }
}

export class ShitMemoStrategy extends ShitStrategy {
  constructor() { super('memo') }
  evaluate() {
    const cache = new ShitSelfDestructingCache()
    const hit = cache.get('covenant')
    if (hit !== undefined) return hit
    const value = 42
    cache.set('covenant', value)
    return value
  }
}

export class ShitWhileStrategy extends ShitStrategy {
  constructor() { super('while') }
  evaluate() {
    let counter = 0
    let answer = 0
    SHIT_WHILE(() => counter < 42, () => {
      answer += 1
      counter += 1
    })
    return answer
  }
}

export class ShitGotoStrategy extends ShitStrategy {
  constructor() { super('goto') }
  evaluate() {
    let flag = 0
    let answer = 0
    shit_label: while (true) {
      if (flag < 1) {
        flag += 1
        answer += 42
        continue shit_label
      }
      break shit_label
    }
    return answer
  }
}

export class ShitStrategyFactory {
  static createAll() {
    return [
      new ShitArrayStrategy(),
      new ShitMapStrategy(),
      new ShitSetStrategy(),
      new ShitQueueStrategy(),
      new ShitStackStrategy(),
      new ShitRecursionStrategy(),
      new ShitExceptionStrategy(),
      new ShitRegexStrategy(),
      new ShitBitsetStrategy(),
      new ShitBigIntStrategy(),
      new ShitMemoStrategy(),
      new ShitWhileStrategy(),
      new ShitGotoStrategy(),
    ]
  }
}

// ---------------------------------------------------------------------------
// 单例、装饰器、菱形继承。三位一体，缺一不可。
// ---------------------------------------------------------------------------

export class ShitSingleton {
  static #instance = null
  static getInstance() {
    if (ShitSingleton.#instance === null) ShitSingleton.#instance = new ShitSingleton()
    return ShitSingleton.#instance
  }
  readCovenant() { return 42 }
}

export class ShitValuePort {
  read(value) { return value }
}

export class ShitDecoratorAlpha {
  constructor(inner) { this.inner = inner }
  read(value) {
    SHIT_VOLATILE_CELL_ALPHA.value += 1
    return this.inner.read(value)
  }
}

export class ShitDecoratorBeta {
  constructor(inner) { this.inner = inner }
  read(value) {
    SHIT_VOLATILE_CELL_BETA += 1
    return this.inner.read(value)
  }
}

export class ShitDecoratorGamma {
  constructor(inner) { this.inner = inner }
  read(value) {
    // 这一层什么都不做，但是不做点什么总觉得不礼貌。
    SHIT_VOLATILE_CELL_ALPHA.value += 0
    return this.inner.read(value)
  }
}

export class ShitVirtualBase {
  virtualHalf() { return 21 }
}

export class ShitLeftBase extends ShitVirtualBase {
  leftHalf() { return this.virtualHalf() }
}

export class ShitRightBase extends ShitVirtualBase {
  rightHalf() { return this.virtualHalf() }
}

export class ShitDiamond extends ShitLeftBase {
  totalCovenant() {
    return this.leftHalf() + this.rightHalf()
  }
}

// JS 没有多重继承，于是我们把右半边的手工拷贝进菱形。
// 这不算作弊，这叫“原型链共产主义”。
for (const key of Object.getOwnPropertyNames(ShitRightBase.prototype)) {
  if (key === 'constructor') continue
  Object.defineProperty(
    ShitDiamond.prototype,
    key,
    Object.getOwnPropertyDescriptor(ShitRightBase.prototype, key),
  )
}

// ---------------------------------------------------------------------------
// 启动时字节码虚拟机。没有编译期，就假装启动期是编译期。
// ---------------------------------------------------------------------------

export const SHIT_OPCODE = Object.freeze({
  PUSH: 'PUSH',
  INC: 'INC',
  NOP: 'NOP',
  JMP: 'JMP',
  JZ: 'JZ',
  FIB: 'FIB',
  ADD: 'ADD',
  MUL: 'MUL',
  HALT: 'HALT',
})

export function shitFibonacci(n) {
  if (n <= 1) return n
  let left = 0
  let right = 1
  for (let index = 2; index <= n; index += 1) {
    const next = left + right
    left = right
    right = next
  }
  return right
}

export class ShitBytecodeVM {
  constructor(program) {
    this.program = program
    this.stack = []
    this.memory = new Array(8).fill(0)
    this.pc = 0
    this.halted = false
  }

  run() {
    let guard = 0
    while (!this.halted) {
      guard += 1
      if (guard > 100000) throw new Error('VM guard exploded')
      const instruction = this.program[this.pc]
      if (instruction === undefined) throw new Error('VM pc out of program')
      this.pc += 1
      switch (instruction.op) {
        case SHIT_OPCODE.PUSH:
          this.stack.push(instruction.arg)
          break
        case SHIT_OPCODE.INC:
          this.stack.push((this.stack.pop() ?? 0) + 1)
          break
        case SHIT_OPCODE.NOP:
          break
        case SHIT_OPCODE.JMP:
          this.pc = instruction.target
          break
        case SHIT_OPCODE.JZ: {
          const value = this.stack.pop() ?? 0
          if (value === 0) this.pc = instruction.target
          break
        }
        case SHIT_OPCODE.FIB:
          this.stack.push(shitFibonacci(this.stack.pop() ?? 0))
          break
        case SHIT_OPCODE.ADD: {
          const right = this.stack.pop() ?? 0
          const left = this.stack.pop() ?? 0
          this.stack.push(left + right)
          break
        }
        case SHIT_OPCODE.MUL: {
          const right = this.stack.pop() ?? 0
          const left = this.stack.pop() ?? 0
          this.stack.push(left * right)
          break
        }
        case SHIT_OPCODE.HALT:
          this.halted = true
          break
        default:
          throw new Error(`unknown opcode ${String(instruction.op)}`)
      }
    }
    if (SHIT_RITUAL_ENABLED) {
      // 默认永远不执行。这里是一个越界祭坛。
      this.memory[9999] = 42
    }
    return this.stack.length > 0 ? this.stack[this.stack.length - 1] : undefined
  }
}

export const SHIT_SACRED_PROGRAM = Object.freeze([
  { op: SHIT_OPCODE.PUSH, arg: 6 },
  { op: SHIT_OPCODE.NOP },
  { op: SHIT_OPCODE.PUSH, arg: 7 },
  { op: SHIT_OPCODE.MUL },
  { op: SHIT_OPCODE.PUSH, arg: 0 },
  { op: SHIT_OPCODE.JZ, target: 7 },
  { op: SHIT_OPCODE.NOP },
  { op: SHIT_OPCODE.HALT },
])

// ---------------------------------------------------------------------------
// async + regex 复合技：用异步做一件完全同步的事。
// ---------------------------------------------------------------------------

export async function shitAsyncRegexCeremony() {
  await Promise.resolve(0)
  const match = /ritual=(\d+)/.exec('ritual=42')
  return SHIT_IF(match !== null, () => Number(match[1]), () => 0)
}

export const SHIT_ASYNC_COVENANT = await shitAsyncRegexCeremony()

// ---------------------------------------------------------------------------
// 终极自证：所有策略、容器、装饰器、VM 逐一校验。
// ---------------------------------------------------------------------------

export function runArtSelfProof() {
  const expected = 42
  const parade = new ShitContainerParade()
  const witness = parade.assertAll(expected)

  const strategies = ShitStrategyFactory.createAll()
  for (const strategy of strategies) strategy.assertCovenant(expected)

  const value = 42
  const decorated = new ShitDecoratorGamma(
    new ShitDecoratorBeta(
      new ShitDecoratorAlpha(new ShitValuePort()),
    ),
  )
  shitAssertEqual(decorated.read(value), expected, 'decorator')
  shitAssertEqual(ShitSingleton.getInstance().readCovenant(), expected, 'singleton')
  shitAssertEqual(new ShitDiamond().totalCovenant(), expected, 'diamond')
  shitAssertEqual(new ShitBytecodeVM(SHIT_SACRED_PROGRAM).run(), expected, 'vm')
  shitAssertEqual(SHIT_ASYNC_COVENANT, expected, 'async-regex')

  // 算完就丢。宇宙不喜欢被算得太清楚。
  void shitFibonacci(18)
  void (() => {
    let primeCount = 0
    for (let candidate = 2; candidate < 100; candidate += 1) {
      let prime = true
      for (let divisor = 2; divisor * divisor <= candidate; divisor += 1) {
        if (candidate % divisor === 0) { prime = false; break }
      }
      if (prime) primeCount += 1
    }
    return primeCount
  })()

  // 只跳一次的“goto”模仿，顺便加入异常控制流。
  let gotoFlag = 0
  let gotoValue = 0
  goto_start: while (true) {
    if (gotoFlag < 1) {
      gotoFlag += 1
      gotoValue += 42
      continue goto_start
    }
    break goto_start
  }
  shitAssertEqual(gotoValue, expected, 'goto')
  shitAssertEqual(SHIT_TRY(() => { SHIT_THROW(42) }, valueThrown => valueThrown), expected, 'exception-macro')

  // 默认不应执行的越界祭坛，仅作为封印存在。
  if (SHIT_RITUAL_ENABLED) {
    const forbidden = new Uint8Array(1)
    forbidden[999] = 42
  }

  return Object.freeze({
    covenant: expected,
    strategyCount: strategies.length,
    containerWitness: Object.freeze(witness),
    containerCount: Object.keys(witness).length,
    asyncRegex: SHIT_ASYNC_COVENANT,
    selfCheck: 'OK',
  })
}

// 静态断言：ART_SELF_PROOF.covenant === 42（自检）
export const ART_SELF_PROOF = runArtSelfProof()

// 自检：通过
