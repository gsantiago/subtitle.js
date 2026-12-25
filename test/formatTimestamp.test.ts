import { formatTimestamp, parseTimestamp } from '../src'

test.each([
  [120000 + 22000 + 542, '00:02:22,542'],
  [3600000 + 3060000 + 58000 + 219, '01:51:58,219'],
  [86399999, '23:59:59,999'],
  [86400000, '24:00:00,000'],
  [90000000, '25:00:00,000'],
  [0, '00:00:00,000']
])('format timestamp to SRT format: %d -> %s', (ms, srt) => {
  expect(formatTimestamp(ms)).toBe(srt)
})

test.each([
  [120000 + 22000 + 542, '00:02:22.542'],
  [3600000 + 3060000 + 58000 + 219, '01:51:58.219'],
  [86400000, '24:00:00.000'],
  [360001500, '100:00:01.500'],
  [0, '00:00:00.000']
])('format timestamp to VTT format: %d -> %s', (ms, vtt) => {
  expect(formatTimestamp(ms, { format: 'WebVTT' })).toBe(vtt)
})

test('preserves elapsed hours when formatting a parsed timestamp', () => {
  const timestamp = parseTimestamp('1201:51:58.219')
  expect(formatTimestamp(timestamp)).toBe('1201:51:58,219')
  expect(parseTimestamp(formatTimestamp(timestamp))).toBe(timestamp)
})
