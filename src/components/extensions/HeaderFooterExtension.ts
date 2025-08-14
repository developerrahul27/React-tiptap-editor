import { Node, mergeAttributes } from '@tiptap/core'

export interface HeaderFooterOptions {
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    headerFooter: {
      setHeader: (attributes: { content: string; position: 'left' | 'center' | 'right' }) => ReturnType
      setFooter: (attributes: { content: string; position: 'left' | 'center' | 'right' }) => ReturnType
    }
  }
}

export default Node.create<HeaderFooterOptions>({
  name: 'headerFooter',

  group: 'block',

  parseHTML() {
    return [
      {
        tag: 'div.header-footer',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(HTMLAttributes, { class: 'header-footer' }), '']
  },

  addCommands() {
    return {
      setHeader:
        (attributes) =>
        ({ commands }) => {
          return commands.insertContent(`<div class="header-footer header ${attributes.position}">${attributes.content}</div>`)
        },
      setFooter:
        (attributes) =>
        ({ commands }) => {
          return commands.insertContent(`<div class="header-footer footer ${attributes.position}">${attributes.content}</div>`)
        },
    }
  },
})
