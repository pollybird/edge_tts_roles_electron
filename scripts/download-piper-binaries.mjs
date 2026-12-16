#!/usr/bin/env node
/**
 * 下载各平台 piper 静态二进制（rhasspy/piper release 2023.11.14-2），
 * 整理为 resources/piper/<triplet>/ 的统一布局供 electron-builder 打包：
 *   piper(.exe) + espeak-ng-data/ + 运行库（.so / .dll）
 * triplet 与 ffmpeg 分发保持一致：
 *   linux-x64 / linux-arm64 / darwin-x64 / darwin-arm64 / win32-x64
 * （win32-arm64 无官方构建，打包时复用 win32-x64 由系统模拟层运行，与 ffmpeg 同例）
 *
 * 用法：node scripts/download-piper-binaries.mjs [--proxy socks-host:port]
 *   --proxy 传给 curl --socks5-hostname（大陆网络访问 GitHub 需要）。
 * 已存在的 triplet 目录跳过（幂等，可重复执行）。
 */
import { spawnSync } from 'child_process'
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { inflateRawSync } from 'zlib'

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..')
const DEST = join(ROOT, 'resources', 'piper')
const VERSION = '2023.11.14-2'
const BASE = `https://github.com/rhasspy/piper/releases/download/${VERSION}`

const TRIPLETS = [
  { triplet: 'linux-x64', archive: 'piper_linux_x86_64.tar.gz', type: 'tar', inner: 'piper', bin: 'piper' },
  { triplet: 'linux-arm64', archive: 'piper_linux_aarch64.tar.gz', type: 'tar', inner: 'piper', bin: 'piper' },
  { triplet: 'darwin-x64', archive: 'piper_macos_x64.tar.gz', type: 'tar', inner: 'piper', bin: 'piper' },
  { triplet: 'darwin-arm64', archive: 'piper_macos_aarch64.tar.gz', type: 'tar', inner: 'piper', bin: 'piper' },
  { triplet: 'win32-x64', archive: 'piper_windows_amd64.zip', type: 'zip', inner: 'piper', bin: 'piper.exe' }
]

const proxyIdx = process.argv.indexOf('--proxy')
const proxy = proxyIdx > -1 ? process.argv[proxyIdx + 1] : null

/** curl 下载（--proxy 时走 socks5），zip 用 unzip 解压 */
function download(archive, destFile) {
  const args = ['-sSL', '--fail', '-o', destFile]
  if (proxy) args.push('--socks5-hostname', proxy)
  args.push(`${BASE}/${archive}`)
  const res = spawnSync('curl', args, { stdio: 'inherit' })
  if (res.status !== 0) throw new Error(`curl ${archive} failed (exit ${res.status})`)
}

/**
 * 纯 Node 解压 zip：读取中央目录 + zlib.inflateRawSync 逐个还原。
 * 不依赖 unzip / tar / PowerShell 等任何外部工具——windows-latest runner 上
 * unzip 不在 PATH（ENOENT），PowerShell Expand-Archive 又存在 ExtractToDirectory
 * 重载解析 bug（MethodCountCouldNotFindBest），外部工具均不可靠。
 * 支持 method 0（stored）与 8（deflate），覆盖 piper_windows_amd64.zip。
 */
function extractZip(archive, outDir) {
  const buf = readFileSync(archive)
  // 从文件尾部定位 EOCD（End Of Central Directory）记录，签名 0x06054b50
  let eocd = -1
  const scanMin = Math.max(0, buf.length - (22 + 65536))
  for (let i = buf.length - 22; i >= scanMin; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  if (eocd < 0) throw new Error(`zip 缺少 EOCD（文件可能损坏）：${archive}`)
  const count = buf.readUInt16LE(eocd + 10) // 总条目数
  let off = buf.readUInt32LE(eocd + 16) // 中央目录起始偏移
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error(`zip 中央目录条目损坏：${archive}`)
    const method = buf.readUInt16LE(off + 10)
    const compSize = buf.readUInt32LE(off + 20)
    const nameLen = buf.readUInt16LE(off + 28)
    const extraLen = buf.readUInt16LE(off + 30)
    const commentLen = buf.readUInt16LE(off + 32)
    const localOff = buf.readUInt32LE(off + 42)
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen)
    const target = join(outDir, name)
    if (name.endsWith('/')) {
      mkdirSync(target, { recursive: true })
    } else {
      // 数据起点以本地文件头（local header）为准
      const lNameLen = buf.readUInt16LE(localOff + 26)
      const lExtraLen = buf.readUInt16LE(localOff + 28)
      const dataStart = localOff + 30 + lNameLen + lExtraLen
      const raw = buf.subarray(dataStart, dataStart + compSize)
      let content
      if (method === 0) content = raw
      else if (method === 8) content = inflateRawSync(raw)
      else throw new Error(`不支持的 zip 压缩方式 ${method}：${name}`)
      mkdirSync(dirname(target), { recursive: true })
      writeFileSync(target, content)
    }
    off += 46 + nameLen + extraLen + commentLen
  }
}

function extract(archive, type, outDir) {
  if (type === 'tar') {
    const res = spawnSync('tar', ['-xzf', archive, '-C', outDir], { stdio: 'inherit' })
    if (res.status !== 0) throw new Error(`tar ${archive} failed`)
  } else {
    extractZip(archive, outDir)
  }
}

for (const { triplet, archive, type, inner, bin } of TRIPLETS) {
  const destDir = join(DEST, triplet)
  if (existsSync(join(destDir, bin))) {
    console.log(`跳过 ${triplet}（已存在）`)
    continue
  }
  console.log(`下载 ${triplet} ← ${archive}`)
  const tmp = join(DEST, `.tmp-${triplet}`)
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp, { recursive: true })
  const archivePath = join(tmp, archive)
  download(archive, archivePath)
  extract(archivePath, type, tmp)
  // 官方包顶层目录名统一为 piper；bin + espeak-ng-data + 平台运行库平铺进 triplet 目录
  const innerDir = join(tmp, inner)
  rmSync(destDir, { recursive: true, force: true })
  mkdirSync(destDir, { recursive: true })
  cpSync(join(innerDir, bin), join(destDir, bin))
  cpSync(join(innerDir, 'espeak-ng-data'), join(destDir, 'espeak-ng-data'), { recursive: true })
  for (const f of readdirSync(innerDir)) {
    if (f.endsWith('.so') || f.endsWith('.dll')) {
      cpSync(join(innerDir, f), join(destDir, f))
    }
  }
  rmSync(tmp, { recursive: true, force: true })
  console.log(`完成 ${triplet} → resources/piper/${triplet}`)
}
console.log('piper 二进制就绪。')
