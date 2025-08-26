import NavBar from '../../components/NavBar';
import Footer from '../../components/Footer';
import { headers } from 'next/headers';

async function getCourses(){ 
  try{
    // Build an absolute URL to ensure server-side fetch works on Vercel
    const h = headers();
    const host = h.get('x-vercel-forwarded-host') || h.get('host') || 'localhost:3000';
    const proto = (host.includes('localhost') || host.includes('127.0.0.1')) ? 'http' : 'https';
    const base = process.env.NEXT_PUBLIC_BASE_URL || `${proto}://${host}`;
    const url = `${base}/api/courses`;
    const res = await fetch(url, { cache: 'no-store' });
    if(!res.ok) {
      console.error('getCourses: non-ok response', res.status);
      return [];
    }
    return await res.json();
  } catch(err){
    // Avoid throwing - return empty array so page still renders
    console.error('getCourses error:', err);
    return [];
  }
}

export default async function Courses(){
  const courses = await getCourses();
  return (
    <>
      <NavBar/>
      <main className="container py-10">
        <h1 className="text-2xl font-extrabold text-blue-900 mb-6">همه دوره‌ها</h1>
        {courses.length === 0 ? (
          <div className="card">
            <p className="text-gray-600">هیچ دوره‌ای برای نمایش موجود نیست یا مشکل در بارگذاری داده‌ها پیش آمد.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c)=>(
              <div key={c.slug} className="card">
                <img src={c.image.startsWith('/') ? c.image : c.image} alt={c.title} className="rounded-xl mb-3 w-full" />
                <div className="font-bold">{c.title}</div>
                <div className="text-sm text-gray-600 mt-1">{c.summary}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-blue-800 font-bold">{typeof c.price === 'number' ? c.price.toLocaleString('fa-IR') : c.price} تومان</span>
                  <a href="#" className="btn btn-primary">ثبت‌نام</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer/>
    </>
  );
}
