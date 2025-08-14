export interface HeaderFooterConfig {
  left: string
  center: string
  right: string
}

export interface EditorState {
  content: string
  headers: HeaderFooterConfig
  footers: HeaderFooterConfig
}

export interface PageInfo {
  pageNumber: number
  totalPages: number
  content: string
  height: number
}
