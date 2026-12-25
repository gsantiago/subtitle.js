import { padLeft } from './utils'
import { FormatOptions } from '.'

export function formatTimestamp(
  timestamp: number,
  options: FormatOptions = { format: 'SRT' }
) {
  const hours = Math.floor(timestamp / 3600000)
  const minutes = Math.floor(timestamp / 60000) % 60
  const seconds = Math.floor(timestamp / 1000) % 60
  const ms = Math.floor(timestamp % 1000)

  return `${padLeft(hours)}:${padLeft(minutes)}:${padLeft(seconds)}${
    options.format === 'WebVTT' ? '.' : ','
  }${padLeft(ms, 3)}`
}
