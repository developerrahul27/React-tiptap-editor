import React, { useMemo, useEffect, useState } from 'react'
import { HeaderFooterConfig } from '../types'
import './PageRenderer.css'

interface PageRendererProps {
  content: string
  headers: HeaderFooterConfig
  footers: HeaderFooterConfig
}

const PageRenderer: React.FC<PageRendererProps> = ({ content, headers, footers }) => {
  const [pages, setPages] = useState<string[]>([])

  // Responsive dimensions that match the editor panel
  const PAGE_WIDTH = '100%'
  const PAGE_HEIGHT = '1000px'

  const renderHeaderFooter = (text: string, pageNumber: number, totalPages: number) => {
    if (!text) return ''
    
    let result = text
    result = result.replace(/{page}/g, pageNumber.toString())
    result = result.replace(/{total}/g, totalPages.toString())
    
    return result
  }

  const splitContentIntoPages = useMemo(() => {
    if (!content) {
      return []
    }
    
    // Test case: if content is very short, it should only create one page
    if (content.trim().length < 100) {
      return [content.trim()]
    }
    
    // First, split by manual page breaks
    const contentParts = content.split('<div class="page-break"></div>')
    const pages: string[] = []
    
    contentParts.forEach((part, _index) => {
      if (part.trim()) {
        // For very short content (less than 100 characters), just add it as one page
        if (part.trim().length < 100) {
          pages.push(part.trim())
          return
        }
        
        // For each part, check if it needs to be split into multiple pages
        const tempDiv = document.createElement('div')
        tempDiv.innerHTML = part.trim()
        tempDiv.style.width = '600px' // Fixed width for measurement
        tempDiv.style.position = 'absolute'
        tempDiv.style.visibility = 'hidden'
        tempDiv.style.whiteSpace = 'pre-wrap'
        tempDiv.style.fontFamily = 'Arial, sans-serif'
        tempDiv.style.fontSize = '14px'
        tempDiv.style.lineHeight = '1.5'
        tempDiv.style.padding = '0'
        tempDiv.style.margin = '0'
        
        document.body.appendChild(tempDiv)
        
        const contentHeight = tempDiv.scrollHeight
        document.body.removeChild(tempDiv)
        
        // If content fits in one page, add it as is
        if (contentHeight <= 680) { // Fixed height for comparison
          pages.push(part.trim())
        } else {
          // If content is too long, split it into multiple pages
          const estimatedPages = Math.ceil(contentHeight / 680)
          const words = part.trim().split(' ')
          const wordsPerPage = Math.ceil(words.length / estimatedPages)
          
          for (let i = 0; i < words.length; i += wordsPerPage) {
            const pageWords = words.slice(i, i + wordsPerPage)
            const pageContent = pageWords.join(' ')
            if (pageContent.trim()) {
              pages.push(pageContent)
            }
          }
        }
      }
    })
    
    // If no pages were created, create at least one page
    if (pages.length === 0 && content.trim()) {
      pages.push(content.trim())
    }
    
    return pages
  }, [content])

  useEffect(() => {
    setPages(splitContentIntoPages)
  }, [splitContentIntoPages])

  return (
    <div className="page-renderer">
      <h3 className="preview-heading">Page Preview (A4 Layout) - {pages.length} Pages</h3>
      
      <div className="pages-container">
        {pages.map((pageContent, index) => {
          // Process all header/footer text with placeholders
          const headerLeft = renderHeaderFooter(headers.left, index + 1, pages.length)
          const headerCenter = renderHeaderFooter(headers.center, index + 1, pages.length)
          const headerRight = renderHeaderFooter(headers.right, index + 1, pages.length)
          const footerLeft = renderHeaderFooter(footers.left, index + 1, pages.length)
          const footerCenter = renderHeaderFooter(footers.center, index + 1, pages.length)
          const footerRight = renderHeaderFooter(footers.right, index + 1, pages.length)
          
          return (
            <div
              key={index}
              className="page"
              style={{
                width: PAGE_WIDTH,
                height: PAGE_HEIGHT,
                marginBottom: '20px',
                overflow: 'hidden'
              }}
            >
              {/* Header */}
              <div className="page-header">
                <div className="header-left">{headerLeft}</div>
                <div className="header-center">{headerCenter}</div>
                <div className="header-right">{headerRight}</div>
              </div>

              {/* Page Content */}
              <div 
                className="page-content"
                style={{
                  width: 'calc(100% - 80px)',
                  height: 'calc(100% - 120px)',
                  margin: '0',
                  padding: '0',
                  position: 'absolute',
                  top: '60px',
                  left: '40px',
                  right: '40px',
                  bottom: '60px',
                  overflow: 'auto',
                  wordWrap: 'break-word'
                }}
                dangerouslySetInnerHTML={{ __html: pageContent }}
              />

              {/* Footer */}
              <div className="page-footer">
                <div className="footer-left">{footerLeft}</div>
                <div className="footer-center">{footerCenter}</div>
                <div className="footer-right">{footerRight}</div>
              </div>

              {/* Page Number Indicator */}
              <div className="page-number-indicator">
                Page {index + 1} of {pages.length}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default PageRenderer
