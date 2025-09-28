"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import CreateBookModal from "@/components/dashboard/CreateBookModal"
import InviteModal from "@/components/dashboard/InviteModal"
import { LogOut, Book } from "lucide-react"

interface BookData {
  id: number
  title: string
  theme: string
  orientation: string
  owner_id: string
  created_at: string
}

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [books, setBooks] = useState<BookData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUser()
    getBooks()
  }, [])

  const getUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    setUser(user)
    setLoading(false)
  }

  const getBooks = async () => {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (data) setBooks(data)
  }

  const handleCreateBook = async (bookData: { title: string; theme: string; orientation: string }) => {
    if (!user) return

    const { data, error } = await supabase
      .from('books')
      .insert([{ ...bookData, owner_id: user.id }])
      .select()

    if (data) {
      setBooks([...data, ...books])
    }
  }

  const handleInvite = async (email: string) => {
    // In a real app, you'd send an email invitation
    alert(`Invitation sent to ${email}`)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  if (loading) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Book className="h-6 w-6" />
            <h1 className="text-xl font-patrick">Flipbook Creator</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">{user?.email}</span>
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-patrick">Your Books</h2>
            <CreateBookModal onCreateBook={handleCreateBook} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <Card key={book.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="font-indie text-lg">{book.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p>Theme: {book.theme}</p>
                    <p>Orientation: {book.orientation}</p>
                    <p>Created: {new Date(book.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" className="flex-1">
                      Open
                    </Button>
                    <InviteModal bookId={book.id} onInvite={handleInvite} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {books.length === 0 && (
            <div className="text-center py-12">
              <Book className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No books yet</h3>
              <p className="text-gray-600 mb-4">Create your first flipbook to get started</p>
              <CreateBookModal onCreateBook={handleCreateBook} />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}