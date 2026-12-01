/** Folds a Session's event window into the rows the chat view renders. */
import { attachedDocumentName } from './harness.ts'
export type Row =
  | { kind: 'user'; key: string; text: string; images: number; documents: string[] }
  | { kind: 'context'; key: string; label: string; text: string }
  | { kind: 'assistant'; key: string; text: string; reasoning: string; live: boolean }
  | { kind: 'tool'; key: string; callId: string; name: string; args: string; result?: string; failed?: boolean; running: boolean; meta?: any }
  | { kind: 'notice'; key: string; text: string; tone: 'info' | 'error' }

const textOf = (content: readonly any[] | undefined, type = 'text'): string =>
  (content ?? []).filter(block => block.type === type).map(block => block.text).join('\n')

export function buildTranscript(entries: readonly any[]): Row[] {
  const rows: Row[] = []
  const tools = new Map<string, Extract<Row, { kind: 'tool' }>>()
  const live = new Map<string, Extract<Row, { kind: 'assistant' }>>()

  const toolRow = (callId: string, name: string, args: string) => {
    let row = tools.get(callId)
    if (row === undefined) {
      row = { kind: 'tool', key: `tool-${callId}`, callId, name, args, running: true }
      tools.set(callId, row)
      rows.push(row)
    }
    return row
  }

  for (const entry of entries) {
    const { type, data, seq } = entry.event
    if (type === 'user/message') {
      const blocks: any[] = data.content ?? []
      const documents = blocks.filter(block => block.type === 'text').map(block => attachedDocumentName(block.text)).filter((name): name is string => name !== undefined)
      const text = blocks.filter(block => block.type === 'text' && attachedDocumentName(block.text) === undefined).map(block => block.text).join('\n')
      const images = blocks.filter(block => block.type === 'image').length
      if (data.source?.kind === 'user') rows.push({ kind: 'user', key: `u-${seq}`, text, images, documents })
      else rows.push({ kind: 'context', key: `c-${seq}`, label: data.source?.summary ?? data.source?.kind ?? 'context', text })
    } else if (type === 'assistant/live-chunk') {
      const { attemptId, chunk } = data
      let row = live.get(attemptId)
      if (row === undefined) {
        row = { kind: 'assistant', key: `live-${attemptId}`, text: '', reasoning: '', live: true }
        live.set(attemptId, row)
        rows.push(row)
      }
      if (chunk.type === 'text-delta') row.text += chunk.text
      else if (chunk.type === 'reasoning-delta') row.reasoning += chunk.text
    } else if (type === 'assistant/message') {
      const text = textOf(data.message.content)
      const reasoning = textOf(data.message.content, 'reasoning')
      if (text !== '' || reasoning !== '') rows.push({ kind: 'assistant', key: `a-${seq}`, text, reasoning, live: false })
      if (data.interrupted) rows.push({ kind: 'notice', key: `i-${seq}`, text: 'Stopped', tone: 'info' })
    } else if (type === 'tool/call') {
      toolRow(data.callId, data.name, data.arguments)
    } else if (type === 'tool/result') {
      const row = toolRow(data.message.toolCallId, 'tool', '')
      row.running = false
      row.failed = data.message.isError === true
      row.result = textOf(data.message.content) || data.error?.reason || ''
      row.meta = data.meta
    } else if (type === 'turn/end') {
      for (const row of tools.values()) row.running = false
      const reason = data.reason
      if (reason?.kind === 'error' || reason?.kind === 'failed') {
        rows.push({ kind: 'notice', key: `e-${seq}`, tone: 'error', text: reason.error?.message ?? reason.message ?? 'The turn failed.' })
      }
    }
  }
  return rows
}

export function parseArgs(raw: string): Record<string, any> {
  try {
    const value = JSON.parse(raw)
    return value !== null && typeof value === 'object' ? value : {}
  } catch {
    return {}
  }
}
