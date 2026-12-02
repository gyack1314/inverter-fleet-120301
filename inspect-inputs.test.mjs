import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { loadInputs } from './inspect-inputs.mjs'

test('读取设备来件，保持收件顺序和原始载荷', async () => {
  const { site, events } = await loadInputs()
  assert.deepEqual(Object.keys(site), ["units", "versions", "sites", "promises"])
  assert.deepEqual(events.map(event => event.receivedAt), [62, 66, 67, 74, 107, 112, 117, 125, 133, 144, 154, 166, 193])
  assert.deepEqual(events.filter(event => event.type === "running").map(event => event.payload), [{"active": "BX-2", "mode": "fast", "serial": "r8", "params": "c3", "at": 60}, {"active": "BX-1", "mode": "ordinary", "serial": "r3", "params": "c1", "at": 73}, {"active": "BX-2", "mode": "ordinary", "serial": "r4", "params": "c2", "at": 131}, {"active": "BX-1", "mode": "ordinary", "serial": "r5", "params": "c1", "at": 190}])
})

test('换工作目录仍可查看配套资料', async () => {
  const entry = fileURLToPath(new URL('./inspect-inputs.mjs', import.meta.url))
  const result = spawnSync(process.execPath, [entry], { cwd: tmpdir(), encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  assert.equal(JSON.parse(result.stdout).frames, 13)
})

test('坏的设备来件报告具体文件和序号', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'device-input-'))
  t.after(() => rm(directory, { recursive: true, force: true }))
  await writeFile(join(directory, 'site.json'), '{}')
  await writeFile(join(directory, 'telemetry.json'), '{"events":[{"type":"no-device"}]}')
  await assert.rejects(loadInputs(directory), /telemetry\.json.*第 1 条/u)
})
