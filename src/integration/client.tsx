/**
 * Browser half of the SideNote DSH plugin.
 *
 * The notepad itself is the shared, host-agnostic implementation. This file
 * only bridges DSH services into it: a sidebar entry, a main panel, theme
 * tokens (inherited through CSS), local storage, and the composer bridge that
 * hands selected text to the running conversation.
 */
import { createElement, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { createSideNote } from '../shared/ui/app'
import { LocalStorageAdapter } from '../shared/storage'
import { detectLanguage } from '../shared/i18n'
import { svg } from '../shared/ui/dom'
import { icons } from '../shared/ui/icons'
import type { HostProject, SendToChatMeta, SendToChatResult, SideNoteHost, SideNoteHandle } from '../shared/host'
import styles from '../shared/styles/sidenote.css'

export const NS = 'sidenote'
export const PANEL_ID = 'sidenote'
export const inject = ['slots', 'layout', 'locale']

const INSERT_EVENT = 'sidenote:insert'
let bridgeListeners = 0
let pluginCtx: any = null

/** Try to place text in the composer; returns false when no conversation is mounted. */
function handToComposer(text: string): boolean {
  if (bridgeListeners === 0) return false
  window.dispatchEvent(new CustomEvent(INSERT_EVENT, { detail: { text } }))
  return true
}

/** Best-effort project detection: the most recently active workspace with a path. */
function projectFromHost(ctx: any): HostProject | null {
  try {
    const workspaces = ctx.get?.('workspaces')?.list?.getSnapshot?.()
    const sessions = ctx.get?.('sessions')?.list?.getSnapshot?.()
    const items: Array<{ path?: string; sessionIds?: string[]; createdAt?: string }> = workspaces?.items ?? []
    if (!Array.isArray(items) || items.length === 0) return null
    const byId = sessions?.byId ?? {}
    let recent: { path?: string } | undefined
    let recentTime = Number.NEGATIVE_INFINITY
    for (const item of items) {
      if (typeof item.path !== 'string' || item.path.trim() === '') continue
      let latest = Number.NEGATIVE_INFINITY
      for (const sessionId of item.sessionIds ?? []) {
        const updated = byId[sessionId]?.updatedAt
        if (typeof updated === 'number') latest = Math.max(latest, updated)
      }
      if (latest === Number.NEGATIVE_INFINITY) latest = Date.parse(item.createdAt ?? '') || 0
      if (latest > recentTime) {
        recent = item
        recentTime = latest
      }
    }
    const cwd = recent?.path
    if (typeof cwd === 'string' && cwd.trim() !== '') {
      const name = cwd.split(/[\\/]/u).filter(Boolean).pop() ?? cwd
      return { name, path: cwd }
    }
  } catch {
    /* project detection is best effort */
  }
  return null
}

function createHost(ctx: any): SideNoteHost {
  return {
    storage: new LocalStorageAdapter('sidenote.v1'),
    language: detectLanguage(),
    project: () => projectFromHost(ctx),
    async sendToChat(text: string, meta: SendToChatMeta): Promise<SendToChatResult> {
      const prompt = meta.title ? `${text}` : text
      if (handToComposer(prompt)) return 'sent'
      try {
        await navigator.clipboard.writeText(text)
        return 'copied'
      } catch {
        return 'unavailable'
      }
    },
  }
}

/** The main-column panel: one notepad instance for the whole profile. */
function SideNotePanel(): ReactNode {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const handle: SideNoteHandle = createSideNote(node, createHost(pluginCtx))
    return () => handle.dispose()
  }, [])
  return createElement('div', { className: 'sn-root', ref, style: { height: '100%', minHeight: 0 } })
}

/** Sidebar rail icon, drawn with the shared thin-line icon set. */
function SideNoteIcon(props: { size?: number }): ReactNode {
  const size = props.size ?? 20
  return createElement('span', {
    className: 'sn-rail-icon',
    style: { width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' },
    dangerouslySetInnerHTML: { __html: svg(icons.notebook, size) },
  })
}

/**
 * Session-scoped bridge: the composer's official input actions are only
 * available to session-scope slot entries, so this invisible entry performs
 * the actual insertion when the panel asks for it.
 */
function ComposerBridge(props: { inputActions?: { insertQuote?: (text: string) => boolean } }): ReactNode {
  const actions = props.inputActions
  useEffect(() => {
    if (!actions) return
    const listener = (event: Event): void => {
      const text = (event as CustomEvent<{ text: string }>).detail?.text
      if (!text) return
      if (actions.insertQuote) actions.insertQuote(text)
    }
    bridgeListeners += 1
    window.addEventListener(INSERT_EVENT, listener)
    return () => {
      bridgeListeners -= 1
      window.removeEventListener(INSERT_EVENT, listener)
    }
  }, [actions])
  return null
}

/** Inject the shared stylesheet once for this plugin. */
function useStyles(ctx: any): void {
  ctx.effect(() => {
    const existing = document.querySelector('style[data-dsh-plugin="dsh-sidenote"]')
    if (existing) return () => {}
    const tag = document.createElement('style')
    tag.dataset.dshPlugin = 'dsh-sidenote'
    tag.textContent = styles as unknown as string
    document.head.append(tag)
    return () => {
      tag.remove()
    }
  }, 'sidenote: stylesheet')
}

export function apply(ctx: any): void {
  pluginCtx = ctx
  useStyles(ctx)

  ctx.slots.inject('main', function* () {
    yield ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        locale: NS,
      },
      SideNotePanel,
    )
  })

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 4,
        label: () => 'SideNote',
        locale: NS,
      },
      SideNoteIcon,
    ),
  )

  ctx.slots.inject('conversation.input.left', () =>
    ctx.slots.register({ name: 'conversation.input.left' }, ComposerBridge),
  )
}
