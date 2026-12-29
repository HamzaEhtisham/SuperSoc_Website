import test from 'node:test'
import assert from 'node:assert/strict'
import { site } from '../src/data/siteContent.js'
import { project, packetAt } from '../src/utils/topology.js'
import { Vector3, OrthographicCamera } from 'three'

test('each inspectable node projects to a distinct location inside the radar', () => {
  const { nodes } = site.topology
  assert.equal(nodes.length, 7)
  const camera = new OrthographicCamera(-6, 6, 3.25, -3.25, 0.1, 40)
  camera.position.z = 15
  camera.updateMatrixWorld()
  const positions = []
  for (const node of nodes) {
    const [x, y] = project(node)
    const projected = new Vector3(node.x, node.height + 0.49, node.z)
      .applyAxisAngle(new Vector3(1, 0, 0), Math.asin(0.46))
      .add(new Vector3(0, -0.25, 0))
      .project(camera)
    assert.ok(Math.abs(x - (projected.x + 1) * 360) < 7)
    assert.ok(Math.abs(y - (1 - projected.y) * 195) < 7)
    assert.ok(x > 40 && x < 680 && y > 30 && y < 360)
    for (const [a, b] of positions) assert.ok(Math.hypot(a - x, b - y) > 100)
    positions.push([x, y])
  }
})

test('packets travel inward, cycle and return after an approved response', () => {
  assert.ok(packetAt('in', 1) < packetAt('in', 2))
  assert.equal(packetAt('cycle', 0), 0)
  assert.equal(packetAt('cycle', 1.5), 1)
  assert.equal(packetAt('response', 0), 1)
  assert.ok(packetAt('response', 2.1) < 0.001)
  assert.ok(packetAt('response', 4.5) > 0.97)
  assert.equal(packetAt('response', 5), null)
  for (const { flow } of site.topology.nodes) {
    for (let t = 0; t < 20; t += 1 / 60) {
      const p = packetAt(flow, t)
      assert.ok(p === null || (p >= 0 && p <= 1))
    }
  }
})

test('the deck and architecture have complete inspector content', () => {
  const { topology, architecture } = site
  for (const n of [...topology.nodes, topology.core, topology.analyst]) {
    assert.ok(n.name && n.description && n.detail && n.color)
  }
  assert.equal(architecture.layers.length, 4)
  for (const l of architecture.layers) assert.ok(l.body && l.tags.length)
})
