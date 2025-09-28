import { Book } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="border-b bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Book className="h-6 w-6" />
          <h1 className="text-xl font-patrick">Flipbook Creator</h1>
        </div>
        <nav className="flex gap-4">
          <Button variant="ghost">New Book</Button>
          <Button variant="ghost">Templates</Button>
        </nav>
      </div>
    </header>
  );
}
