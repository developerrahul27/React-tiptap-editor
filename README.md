# Tiptap Pagination Editor

A React-based rich text editor with advanced pagination capabilities, built using Tiptap 2.x. This editor provides A4 page layout, dynamic headers/footers, manual page breaks, and print-ready output.

## ✨ Features

### 🎯 Core Functionality

- **Rich Text Editing**: Full-featured text editor with comprehensive formatting options
- **A4 Page Layout**: Visual page boundaries showing multiple pages
- **Dynamic Pagination**: Automatic content splitting across pages
- **Manual Page Breaks**: Insert page breaks at specific locations
- **Real-time Preview**: Live preview of paginated content
- **Advanced Formatting**: Text alignment, highlighting, links, images, tables, and more

### 📄 Headers & Footers

- **Dynamic Content**: Support for `{page}` and `{total}` placeholders
- **Three Positions**: Left, center, and right alignment options
- **Customizable**: User-defined header and footer content
- **Print Survival**: Headers/footers preserved in print/export

### 🖨️ Print & Export

- **Print-Ready Output**: Clean, professional print layout
- **PDF Export**: Save as PDF with proper pagination
- **UI Hiding**: All editor controls hidden in print mode
- **Page Breaks**: Proper page break handling for multi-page documents

## 🚀 Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd tiptap-pagination-editor
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   ```
   http://localhost:3000 (or 3001 if 3000 is busy)
   ```

### Build for Production

```bash
npm run build
```

## 🛠️ Usage

### Basic Editing

1. **Type Content**: Start typing in the left editor panel
2. **Format Text**: Use toolbar buttons for bold, italic, headings, lists
3. **Real-time Preview**: See paginated output in the right preview panel

### Advanced Formatting Tools

#### Text Formatting
- **Bold, Italic, Strike**: Basic text emphasis
- **Highlight**: Text highlighting with yellow background
- **Headings**: H1, H2, and H3 heading levels
- **Lists**: Bullet and numbered lists

#### Text Alignment
- **Left, Center, Right**: Text alignment options
- **Justify**: Full text justification
- **Alignment Types**: Works with headings and paragraphs

#### Content Elements
- **Blockquotes**: Styled quote blocks with left border
- **Code Blocks**: Syntax-highlighted code with background
- **Horizontal Rules**: Divider lines between content
- **Links**: Clickable URLs with prompt input
- **Images**: Image insertion with URL input

### Adding Page Breaks

1. **Manual Break**: Click "📄 Add Page Break" button
2. **Visual Indicator**: Page break appears as a horizontal line
3. **Automatic Pagination**: Content automatically flows to next page

### Customizing Headers/Footers

1. **Header Fields**: Set left, center, and right header content
2. **Footer Fields**: Set left, center, and right footer content
3. **Dynamic Placeholders**: Use `{page}` for current page, `{total}` for total pages
4. **Example**: Set footer center to "Page {page} of {total}"

### Printing/Exporting

1. **Print Document**: Click "🖨️ Print Document" button
2. **Print Preview**: Review paginated layout
3. **Save as PDF**: Use browser's "Save as PDF" option
4. **Clean Output**: Only content and headers/footers visible

## 📋 Toolbar Organization:

- **Section 1**: Basic formatting (Bold, Italic, Strike, Highlight)
- **Section 2**: Headings and lists (H1, H2, H3, Bullet, Numbered)
- **Section 3**: Content elements (Quote, Code, Rule, Link, Image)
- **Section 4**: Text alignment (Left, Center, Right, Justify)
- **Section 5**: Document tools (Page Break, Print)

## 🏗️ Technical Architecture

### Tech Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tiptap 2.x**: Rich text editor framework with advanced extensions
- **Vite**: Fast build tool and dev server
- **CSS Grid/Flexbox**: Responsive layout system

### Tiptap Extensions

#### Core Extensions (StarterKit)
- **Document, Text, Paragraph**: Basic document structure
- **Heading**: H1, H2, H3 heading levels
- **Bold, Italic, Strike**: Text emphasis
- **BulletList, OrderedList**: List management
- **Blockquote**: Quote blocks
- **CodeBlock**: Code formatting
- **HorizontalRule**: Divider lines

#### Advanced Extensions
- **TextAlign**: Text alignment (left, center, right, justify)
- **Highlight**: Text highlighting
- **Link**: URL insertion and management
- **Image**: Image insertion
- **Custom Extensions**: Page breaks and header/footer support

### Project Structure

```
src/
├── components/
│   ├── PaginationEditor.tsx      # Main editor component
│   ├── EditorToolbar.tsx         # Toolbar with controls
│   ├── PageRenderer.tsx          # Paginated preview renderer
│   └── extensions/               # Custom Tiptap extensions
│       ├── PageBreakExtension.ts # Page break functionality
│       └── HeaderFooterExtension.ts # Header/footer support
├── types/
│   └── index.ts                  # TypeScript type definitions
├── App.tsx                       # Main application component
└── main.tsx                      # Application entry point
```

### Key Components

#### PaginationEditor

- Manages editor state and content
- Coordinates between Tiptap editor and page renderer
- Handles header/footer configuration

#### EditorToolbar

- Text formatting controls (bold, italic, headings, lists)
- Page break insertion
- Header/footer configuration inputs
- Print functionality

#### PageRenderer

- Renders paginated preview
- Splits content into virtual pages
- Handles dynamic header/footer rendering
- Manages page break positioning

### Custom Extensions

#### PageBreakExtension

- Adds `<div class="page-break">` nodes
- Provides `setPageBreak()` command
- Handles page break rendering and styling

#### HeaderFooterExtension

- Adds header/footer node support
- Provides `setHeader()` and `setFooter()` commands
- Enables structured header/footer content

## 🎨 Styling & Layout

### A4 Page Dimensions

- **Width**: Responsive (100% of container)
- **Height**: 1000px (A4 equivalent)
- **Margins**: 40px left/right, 60px top/bottom
- **Content Area**: 880px × 880px

### Print Styles

- **UI Hiding**: All editor controls hidden in print
- **Clean Layout**: No shadows, borders, or UI elements
- **Page Breaks**: Proper CSS page break handling
- **Typography**: Consistent text formatting maintained

## 🔧 Configuration

### Header/Footer Defaults

```typescript
headers: { 
  left: '', 
  center: '', 
  right: '' 
},
footers: { 
  left: '', 
  center: 'Page {page} of {total}', 
  right: '' 
}
```

### Content Splitting Logic

- **Manual Breaks**: Content split at `<div class="page-break">` tags
- **Automatic Splitting**: Content split when height exceeds 680px
- **Word-based Splitting**: Intelligent word boundary handling
- **Minimum Content**: Pages with <100 characters create single page

## 🚧 Limitations & Considerations

### Current Constraints

- **Fixed Page Height**: A4 equivalent height (1000px)
- **Content Overflow**: Very long content may create many pages
- **Browser Compatibility**: Print styles vary by browser
- **Mobile Layout**: Optimized for desktop/tablet use

### Browser Support

- **Chrome/Edge**: Full support, optimal print experience
- **Firefox**: Good support, minor print style differences
- **Safari**: Good support, some print style variations
- **Mobile Browsers**: Limited print functionality

## 🚀 Future Enhancements

### Planned Features

- **Custom Page Sizes**: Support for Letter, Legal, and custom dimensions
- **Advanced Typography**: Font selection, line spacing, text alignment
- **Image Support**: Image insertion and positioning
- **Table Support**: Data table creation and formatting
- **Export Formats**: DOCX, RTF, and other document formats

### Performance Improvements

- **Virtual Scrolling**: Handle very long documents efficiently
- **Lazy Rendering**: Render pages on-demand
- **Content Caching**: Cache rendered pages for better performance

## 🐛 Troubleshooting

### Common Issues

#### Content Not Showing in Preview

- Check browser console for errors
- Ensure Tiptap editor is properly initialized
- Verify content is being set in editor state

#### Print Layout Issues

- Use Chrome/Edge for best print experience
- Check print preview before printing
- Ensure print styles are loading correctly

#### Page Break Problems

- Verify PageBreakExtension is loaded
- Check for JavaScript errors in console
- Ensure page break HTML is properly inserted

### Debug Mode

Enable debug logging by adding console.log statements in key functions:

- `onUpdate` callback in PaginationEditor
- `splitContentIntoPages` in PageRenderer
- `renderHeaderFooter` in PageRenderer

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions, issues, or feature requests:

- Create an issue in the GitHub repository
- Check existing issues for solutions
- Review the troubleshooting section above

---

**Built with ❤️ using React, Tiptap, and modern web technologies**