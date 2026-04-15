import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)

  // 1. New State for the Form
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    fetchNotes()
  }, [])

  async function fetchNotes() {
    setLoading(true)
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) console.error('Fetch Error:', error)
    else setNotes(data)
    setLoading(false)
  }

  // 2. The "Create" Function
  async function addNote() {
    if (!title || !content) return alert("Please fill in both fields!")

    const { error } = await supabase
      .from('notes')
      .insert([{ title, content }])

    if (error) {
      alert("Error saving note!")
      console.error(error)
    } else {
      setTitle('') // Clear input
      setContent('') // Clear input
      fetchNotes() // Refresh the list automatically
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8">
      <header className="max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-blue-400">My Notes</h1>
      </header>

      {/* 3. THE FORM */}
      <section className="max-w-4xl mx-auto mb-12 p-6 bg-slate-900 border border-slate-800 rounded-2xl">
        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Note Title..."
            className="bg-slate-950 border border-slate-700 p-3 rounded-lg focus:border-blue-500 outline-none"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Write your thoughts..."
            className="bg-slate-950 border border-slate-700 p-3 rounded-lg h-32 focus:border-blue-500 outline-none"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button
            onClick={addNote}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-all"
          >
            Save Note
          </button>
        </div>
      </section>

      {/* 4. THE LIST */}
      <main className="max-w-4xl mx-auto">
        {loading ? (
          <p className="animate-pulse text-slate-500">Connecting to cloud...</p>
        ) : (
          <div className="grid gap-4">
            {notes.map((note) => (
              <div key={note.id} className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
                <h3 className="text-xl font-bold text-white">{note.title}</h3>
                <p className="text-slate-400 mt-2">{note.content}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App