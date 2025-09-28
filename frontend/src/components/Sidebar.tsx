import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Sidebar() {
  const books = [
    { id: 1, title: "My First Book", pages: 12 },
    { id: 2, title: "Adventure Story", pages: 8 },
  ];

  return (
    <aside className="w-64 border-r bg-gray-50 p-4">
      <div className="mb-4">
        <Button className="w-full">
          <Plus className="mr-2 h-4 w-4" />
          New Book
        </Button>
      </div>
      <div className="space-y-2">
        <h2 className="font-semibold text-sm text-gray-600 mb-3">Your Books</h2>
        {books.map((book) => (
          <Card key={book.id} className="p-3 cursor-pointer hover:bg-gray-100">
            <h3 className="font-indie text-sm font-medium">{book.title}</h3>
            <p className="text-xs text-gray-500">{book.pages} pages</p>
          </Card>
        ))}
      </div>
    </aside>
  );
}
