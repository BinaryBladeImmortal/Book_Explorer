import { Book } from '../lib/supabase';
import { User, Tag, Calendar, Star } from 'lucide-react';

interface BookDetailsProps {
  book: Book;
}

export default function BookDetails({ book }: BookDetailsProps) {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-5xl mx-auto">
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2 bg-gradient-to-br from-blue-50 to-slate-100 p-8 flex items-center justify-center">
          <div className="relative">
            <img
              src={book.cover_image}
              alt={book.title}
              className="w-full max-w-sm rounded-xl shadow-2xl border-4 border-white"
            />
            <div className="absolute -bottom-4 -right-4 bg-amber-400 text-white p-4 rounded-full shadow-lg">
              <Star className="w-8 h-8 fill-white" />
            </div>
          </div>
        </div>

        <div className="md:col-span-3 p-8">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">{book.title}</h1>
            <p className="text-xl text-gray-600 flex items-center gap-2">
              <User className="w-5 h-5" />
              by <span className="font-semibold text-blue-600">{book.author}</span>
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Tag className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Genre</p>
                <span className="inline-block bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                  {book.genre}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-slate-100 p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Date Added</p>
                <p className="text-gray-900 font-semibold">
                  {new Date(book.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Book</h2>
            <p className="text-gray-700 leading-relaxed text-lg">{book.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
