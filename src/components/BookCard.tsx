import { Link } from 'react-router-dom';
import { Book } from '../lib/supabase';
import { Star } from 'lucide-react';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link to={`/book/${book.id}`}>
      <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full border border-gray-100 hover:border-blue-300 hover:-translate-y-1">
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100">
          <img
            src={book.cover_image}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-md">
            <span className="text-xs font-bold text-blue-600">{book.genre}</span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3 flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="font-medium">{book.author}</span>
          </p>
          <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
            {book.description}
          </p>
        </div>
      </div>
    </Link>
  );
}
