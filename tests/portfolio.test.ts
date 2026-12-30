import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { filterDishes, type Dish } from '../src/data/portfolio.ts'

const dishes: Dish[] = [
  { id: '1', title: 'Italian chicken', region: 'Italian-inspired', type: 'Chicken', description: '' },
  { id: '2', title: 'American chicken', region: 'American', type: 'Chicken', description: '' },
  { id: '3', title: 'Italian pasta', region: 'Italian-inspired', type: 'Pasta', description: '' },
]

test('filters dishes by region, food type, or both', () => {
  assert.deepEqual(filterDishes(dishes, 'All', 'All'), dishes)
  assert.deepEqual(filterDishes(dishes, 'Italian-inspired', 'All'), [dishes[0], dishes[2]])
  assert.deepEqual(filterDishes(dishes, 'All', 'Chicken'), [dishes[0], dishes[1]])
  assert.deepEqual(filterDishes(dishes, 'American', 'Chicken'), [dishes[1]])
  assert.deepEqual(filterDishes(dishes, 'American', 'Pasta'), [])
  assert.deepEqual(filterDishes([], 'All', 'All'), [])
})

test('each Italian region has a selectable map shape and credited dish', () => {
  const regions: Array<{
    id: number, name: string, path: string, dish: string,
    otherDishes: string[], image: string, source: string, credit: string, license: string
  }> = JSON.parse(readFileSync(new URL('../src/data/italy-regions.json', import.meta.url), 'utf8'))
  assert.equal(regions.length, 20)
  assert.equal(new Set(regions.map((region) => region.id)).size, regions.length)
  assert.equal(new Set(regions.map((region) => region.name)).size, regions.length)
  for (const region of regions) {
    assert.ok(region.path.startsWith('M'), region.name)
    assert.ok(region.dish && region.image && region.source && region.credit && region.license, region.name)
    assert.ok(region.otherDishes.length >= 2 && region.otherDishes.every(Boolean), region.name)
  }
})
