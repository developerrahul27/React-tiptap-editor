import './App.css'
import PaginationEditor from './components/PaginationEditor'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Tiptap Pagination Editor</h1>
        <p>A rich text editor with A4 page layout and dynamic headers/footers</p>
      </header>
      <main>
        <PaginationEditor />
      </main>
    </div>
  )
}

export default App
