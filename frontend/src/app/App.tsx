import { NewsFeedPage } from '@/features/news/pages/NewsFeedPage';
import { Header } from '@/shared/components/Header';
import { Routes, Route } from 'react-router-dom';
import React from 'react';
import { NewsDetailsPage } from '@/features/news/pages/NewsDetailsPage';

function App() {
  return (
    <div className='min-h-screen bg-slate-950 text-slate-50'>
      <Header />

      <main className='px-6 py-4'>
        <Routes>
          <Route path='/' element={<NewsFeedPage />} />
          <Route path='/article/:id' element={<NewsDetailsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
