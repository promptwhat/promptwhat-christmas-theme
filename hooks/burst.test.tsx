import { expect, test } from 'claude-code/testing'

const BACKDROP = {
  plugin: 'christmas-theme',
  component: 'Backdrop',
  props: { scene: 'snowfall', plugin: 'christmas-theme', glass: { blur: 6, opacity: 0.4 } },
  surface: 'desktop',
} as const

test('평소엔 굵은 눈이 없다', async $ => {
  const ui = await $.ui.mount(BACKDROP)
  const svg = JSON.stringify(await ui.find({ type: 'Svg' }))
  expect(svg.includes('viewBox')).toBe(true)
  expect(svg.includes('@keyframes pour')).toBe(false)
  await ui.unmount()
})

test('보낸 직후(상태에 번호가 있을 때)엔 굵은 눈이 쏟아진다', async ($, on) => {
  on('state.get', () => ({ value: { value: { shape: 'burst-1', value: 4242 }, version: 1 } }))
  const ui = await $.ui.mount(BACKDROP)
  const svg = JSON.stringify(await ui.find({ type: 'Svg' }))
  expect(svg.includes('@keyframes pour')).toBe(true)
  expect(svg.includes('b4242')).toBe(true)
  await ui.unmount()
})
