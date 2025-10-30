import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 bg-slate-700 text-white ">
      <h1 className='text-6xl font-bold text-yellow-500'>404</h1>
      <h2 className='text-2xl font-semibold'>Halaman Tidak Ditemukan</h2>
      <p className='text-gray-400'>Maaf, halaman yang Anda cari tidak ada.</p>
      <Link to="/" className='text-blue-500 hover:underline'>Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFoundPage;