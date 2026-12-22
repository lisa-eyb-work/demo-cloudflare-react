import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', textAlign: 'center', padding: '4rem 1rem' }}>
      <h1>أهلاً بيك في صفحتي الأولى</h1>
      <p>الموقع ده اتبنى بـ React واتنشر على Cloudflare Pages.</p>
      <button onClick={() => setCount(count + 1)} style={{ padding: '0.6rem 1.2rem', fontSize: '1rem', borderRadius: '8px', border: '1px solid #ccc', cursor: 'pointer' }}>
        ضغطت {count} مرة
      </button>
      <p style={{ color: '#888', marginTop: '2rem', fontSize: '0.85rem' }}>
        {supabaseUrl ? 'متغيرات البيئة وصلت صح ✅' : 'مفيش متغيرات بيئة'}
      </p>
    </main>
  )
}
