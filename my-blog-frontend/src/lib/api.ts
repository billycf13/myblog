const BASE_URL = 'http://localhost:8787'

export async function getPosts() {
  const res = await fetch(`${BASE_URL}/api/collections/blog-posts/content`)
  if (!res.ok) return []
  const json = await res.json()
  
  // data ada di json.data, dan konten ada di item.data
  return json.data.map(item => ({
    id: item.id,
    ...item.data  // spread isi kontennya langsung
  }))
}

export async function getPages(){
  const res = await fetch(`${BASE_URL}/api/collections/pages/content`)
  if (!res.ok) return []
  const json = await res.json()
  return json.data.map(item => ({
    id: item.id,
    ...item.data
  }))
}
