import React, { useState, useCallback, useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import PageBreakExtension from '../components/extensions/PageBreakExtension'
import HeaderFooterExtension from '../components/extensions/HeaderFooterExtension'
import EditorToolbar from '../components/EditorToolbar'
import PageRenderer from '../components/PageRenderer'
import { EditorState, HeaderFooterConfig } from '../types'
import './PaginationEditor.css'

// Default content for the editor
const DEFAULT_CONTENT = `
  <h1>Welcome to the Pagination Editor</h1>
  <p>This is a Tiptap-based editor with A4 page layout, dynamic headers/footers, and page break support.</p>
  <p>You can:</p>
  <ul>
    <li>Add manual page breaks using the toolbar</li>
    <li>Customize headers and footers</li>
    <li>See real-time page layout</li>
    <li>Print or export with proper pagination</li>
  </ul>
  <p>Try adding some content and page breaks to see how the pagination works!</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
  
  <div class="page-break"></div>
  
  <h2>Second Page Content</h2>
  <p>This content appears on a new page after the manual page break. The dynamic page numbering should now show "Page 2 of 2" in the footer.</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
  <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
`

// Default header/footer configuration
const DEFAULT_HEADERS: HeaderFooterConfig = { left: '', center: '', right: '' }
const DEFAULT_FOOTERS: HeaderFooterConfig = { left: '', center: 'Page {page} of {total}', right: '' }

const PaginationEditor: React.FC = () => {
  const [editorState, setEditorState] = useState<EditorState>({
    content: '',
    headers: DEFAULT_HEADERS,
    footers: DEFAULT_FOOTERS
  })

  const editor = useEditor({
    extensions: [
      StarterKit,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
        alignments: ['left', 'center', 'right', 'justify']
      }),
      Highlight,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'link'
        }
      }),
      Image,
      PageBreakExtension,
      HeaderFooterExtension
    ],
    content: DEFAULT_CONTENT,
    onUpdate: ({ editor }) => {
      const htmlContent = editor.getHTML()
      setEditorState(prev => ({
        ...prev,
        content: htmlContent
      }))
    },
    onCreate: ({ editor }) => {
      // Set initial content when editor is created
      const htmlContent = editor.getHTML()
      setEditorState(prev => ({
        ...prev,
        content: htmlContent
      }))
    }
  })

  useEffect(() => {
    if (editor && !editorState.content) {
      const htmlContent = editor.getHTML()
      setEditorState(prev => ({
        ...prev,
        content: htmlContent
      }))
    }
  }, [editor, editorState.content])

  const handleHeaderFooterChange = useCallback((type: 'headers' | 'footers', field: keyof HeaderFooterConfig, value: string) => {
    setEditorState((prev: EditorState) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value
      }
    }))
  }, [])

  const addPageBreak = useCallback(() => {
    if (editor) {
      editor.commands.setPageBreak()
      setEditorState((prev: EditorState) => ({
        ...prev,
        content: editor.getHTML()
      }))
    }
  }, [editor])

  const printDocument = useCallback(() => {
    try {
      window.print()
    } catch (error) {
      console.error('Print failed:', error)
      // Fallback: could show a user-friendly error message
    }
  }, [])

  if (!editor) {
    return <div className="loading-state">Loading editor...</div>
  }

  return (
    <div className="pagination-editor">
      <EditorToolbar 
        editor={editor}
        onAddPageBreak={addPageBreak}
        onPrint={printDocument}
        headers={editorState.headers}
        footers={editorState.footers}
        onHeaderFooterChange={handleHeaderFooterChange}
      />
      
      <div className="editor-container">
        <div className="editor-sidebar">
          <EditorContent editor={editor} className="tiptap-editor" />
        </div>
        
        <div className="preview-sidebar">
          <PageRenderer 
            content={editorState.content}
            headers={editorState.headers}
            footers={editorState.footers}
          />
        </div>
      </div>
    </div>
  )
}

export default PaginationEditor
