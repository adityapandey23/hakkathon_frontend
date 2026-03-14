'use client';

import { Card, CardContent } from './ui/card';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function BookCard({ book }) {
  const router = useRouter();
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    setCurrentUserId(userId);
  }, []);

  const isBorrowedByCurrentUser = book.isBorrowed && book.borrowedBy === currentUserId;
  const isBorrowedByOther = book.isBorrowed && book.borrowedBy !== currentUserId;

  const getDaysUntilDue = (dueDate) => {
    if (!dueDate) return null;
    return Math.ceil((new Date(dueDate) - new Date()) / (1000 * 60 * 60 * 24));
  };

  const daysUntilDue = isBorrowedByCurrentUser && book.dueDate ? getDaysUntilDue(book.dueDate) : null;

  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    return new Date(dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <Card 
      className="group cursor-pointer border-transparent bg-white transition-all duration-200 hover:shadow-lg hover:ring-2 hover:ring-primary/10"
      onClick={() => router.push(`/student/books/${book.id}`)}
    >
      <CardContent className="p-5">
        <h3 className="font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-primary transition-colors">{book.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{book.author}</p>
        <div className="mt-1 flex items-center gap-2">
          <span className="inline-block rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">{book.category}</span>
        </div>
        
        <div className="mt-4">
          {isBorrowedByCurrentUser ? (
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                Borrowed by You
              </span>
              {book.dueDate && (
                <p className={`mt-2 text-xs ${
                  daysUntilDue !== null && daysUntilDue < 0 ? 'font-semibold text-red-600' :
                  daysUntilDue !== null && daysUntilDue < 3 ? 'text-red-600' :
                  daysUntilDue !== null && daysUntilDue < 7 ? 'text-amber-600' : 'text-muted-foreground'
                }`}>
                  Due {formatDueDate(book.dueDate)}
                  {daysUntilDue !== null && (
                    <span className="ml-1">
                      {daysUntilDue < 0 ? `(${Math.abs(daysUntilDue)}d overdue)` : daysUntilDue === 0 ? '(today)' : `(${daysUntilDue}d left)`}
                    </span>
                  )}
                </p>
              )}
            </div>
          ) : isBorrowedByOther ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>
              Unavailable
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Available
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
