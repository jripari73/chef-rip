import assert from 'node:assert/strict'
import { test } from 'node:test'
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
