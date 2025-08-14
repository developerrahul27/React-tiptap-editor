import React from 'react'
import { Editor } from '@tiptap/react'
import { HeaderFooterConfig } from '../types'
import './EditorToolbar.css'

interface EditorToolbarProps {
  editor: Editor
  onAddPageBreak: () => void
  onPrint: () => void
  headers: HeaderFooterConfig
  footers: HeaderFooterConfig
  onHeaderFooterChange: (type: 'headers' | 'footers', field: keyof HeaderFooterConfig, value: string) => void
}

// Button configuration for better maintainability
const FORMATTING_BUTTONS = [
  {
    key: 'bold',
    icon: <strong>B</strong>,
    label: 'Bold',
    action: (editor: Editor) => editor.chain().focus().toggleBold().run(),
    isActive: (editor: Editor) => editor.isActive('bold')
  },
  {
    key: 'italic',
    icon: <em>I</em>,
    label: 'Italic',
    action: (editor: Editor) => editor.chain().focus().toggleItalic().run(),
    isActive: (editor: Editor) => editor.isActive('italic')
  },
  {
    key: 'strike',
    icon: <span style={{ textDecoration: 'line-through' }}>S</span>,
    label: 'Strike',
    action: (editor: Editor) => editor.chain().focus().toggleStrike().run(),
    isActive: (editor: Editor) => editor.isActive('strike')
  },
  {
    key: 'highlight',
    icon: <span style={{ backgroundColor: '#fef08a', padding: '2px 4px', borderRadius: '3px' }}>H</span>,
    label: 'Highlight',
    action: (editor: Editor) => editor.chain().focus().toggleHighlight().run(),
    isActive: (editor: Editor) => editor.isActive('highlight')
  }
]

const HEADING_BUTTONS = [
  { level: 1 as const, label: 'H1' },
  { level: 2 as const, label: 'H2' },
  { level: 3 as const, label: 'H3' }
]

const LIST_BUTTONS = [
  {
    key: 'bulletList',
    icon: <span>•</span>,
    label: 'List',
    action: (editor: Editor) => editor.chain().focus().toggleBulletList().run(),
    isActive: (editor: Editor) => editor.isActive('bulletList')
  },
  {
    key: 'orderedList',
    icon: <span>1.</span>,
    label: 'Numbered',
    action: (editor: Editor) => editor.chain().focus().toggleOrderedList().run(),
    isActive: (editor: Editor) => editor.isActive('orderedList')
  }
]

const CONTENT_BUTTONS = [
  {
    key: 'blockquote',
    icon: <span>"</span>,
    label: 'Quote',
    action: (editor: Editor) => editor.chain().focus().toggleBlockquote().run(),
    isActive: (editor: Editor) => editor.isActive('blockquote')
  },
  {
    key: 'codeBlock',
    icon: <span>&lt;/&gt;</span>,
    label: 'Code',
    action: (editor: Editor) => editor.chain().focus().toggleCodeBlock().run(),
    isActive: (editor: Editor) => editor.isActive('codeBlock')
  },
  {
    key: 'horizontalRule',
    icon: <span>—</span>,
    label: 'Rule',
    action: (editor: Editor) => editor.chain().focus().setHorizontalRule().run(),
    isActive: () => false
  }
]

const ALIGNMENT_BUTTONS = [
  { alignment: 'left', icon: '⬅️', label: 'Left' },
  { alignment: 'center', icon: '↔️', label: 'Center' },
  { alignment: 'right', icon: '➡️', label: 'Right' },
  { alignment: 'justify', icon: '↔️↔️', label: 'Justify' }
]

// Helper function for prompt input
const promptForInput = (message: string): string | null => {
  const input = window.prompt(message)
  return input?.trim() || null
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
  editor,
  onAddPageBreak,
  onPrint,
  headers,
  footers,
  onHeaderFooterChange
}) => {
  if (!editor) {
    return null
  }

  const handleLinkInsert = () => {
    const url = promptForInput('Enter URL')
    if (url) {
      editor.chain().focus().setLink({ href: url }).run()
    }
  }

  const handleImageInsert = () => {
    const url = promptForInput('Enter image URL')
    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }

  const handleTextAlign = (alignment: string) => {
    editor.chain().focus().setTextAlign(alignment as any).run()
  }

  const handleHeadingToggle = (level: 1 | 2 | 3) => {
    editor.chain().focus().toggleHeading({ level }).run()
  }

  return (
    <div className="editor-toolbar">
      {/* Row 1: Text Formatting & Structure */}
      <div className="toolbar-section">
        {FORMATTING_BUTTONS.map(({ key, icon, label, action, isActive }) => (
          <button
            key={key}
            onClick={() => action(editor)}
            className={isActive(editor) ? 'is-active' : ''}
            title={label}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
        
        {HEADING_BUTTONS.map(({ level, label }) => (
          <button
            key={`heading-${level}`}
            onClick={() => handleHeadingToggle(level)}
            className={editor.isActive('heading', { level }) ? 'is-active' : ''}
            title={label}
          >
            <strong>{label}</strong>
            <span>{label}</span>
          </button>
        ))}
        
        {LIST_BUTTONS.map(({ key, icon, label, action, isActive }) => (
          <button
            key={key}
            onClick={() => action(editor)}
            className={isActive(editor) ? 'is-active' : ''}
            title={label}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
        
        {CONTENT_BUTTONS.map(({ key, icon, label, action, isActive }) => (
          <button
            key={key}
            onClick={() => action(editor)}
            className={isActive(editor) ? 'is-active' : ''}
            title={label}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Row 2: Advanced Tools & Actions */}
      <div className="toolbar-section">
        <button
          onClick={handleLinkInsert}
          className={editor.isActive('link') ? 'is-active' : ''}
          title="Insert Link"
        >
          <span>🔗</span>
          <span>Link</span>
        </button>
        
        <button
          onClick={handleImageInsert}
          title="Insert Image"
        >
          <span>🖼️</span>
          <span>Image</span>
        </button>
        
        {ALIGNMENT_BUTTONS.map(({ alignment, icon, label }) => (
          <button
            key={`align-${alignment}`}
            onClick={() => handleTextAlign(alignment)}
            className={editor.isActive({ textAlign: alignment }) ? 'is-active' : ''}
            title={`Align ${label}`}
          >
            <span>{icon}</span>
            <span>{label}</span>
          </button>
        ))}
        
        <button
          onClick={onAddPageBreak}
          title="Add Page Break"
          className="page-break-btn"
        >
          <span>📄</span>
          <span>Page Break</span>
        </button>
        
        <button
          onClick={onPrint}
          title="Print Document"
          className="print-btn"
        >
          <span>🖨️</span>
          <span>Print</span>
        </button>
      </div>

      {/* Row 3: Header/Footer Configuration */}
      <div className="header-footer-controls">
        <div className="headers-section">
          <label>📄 Document Headers</label>
          <div className="input-row">
            <input
              type="text"
              placeholder="Left header (e.g., Document Title)"
              value={headers.left}
              onChange={(e) => onHeaderFooterChange('headers', 'left', e.target.value)}
            />
            <input
              type="text"
              placeholder="Center header (e.g., Company Name)"
              value={headers.center}
              onChange={(e) => onHeaderFooterChange('headers', 'center', e.target.value)}
            />
            <input
              type="text"
              placeholder="Right header (e.g., Date)"
              value={headers.right}
              onChange={(e) => onHeaderFooterChange('headers', 'right', e.target.value)}
            />
          </div>
        </div>

        <div className="footers-section">
          <label>📄 Document Footers</label>
          <div className="input-row">
            <input
              type="text"
              placeholder="Left footer (e.g., Author)"
              value={footers.left}
              onChange={(e) => onHeaderFooterChange('footers', 'left', e.target.value)}
            />
            <input
              type="text"
              placeholder="Page {page} of {total}"
              value={footers.center}
              onChange={(e) => onHeaderFooterChange('footers', 'center', e.target.value)}
            />
            <input
              type="text"
              placeholder="Right footer (e.g., Confidential)"
              value={footers.right}
              onChange={(e) => onHeaderFooterChange('footers', 'right', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditorToolbar
