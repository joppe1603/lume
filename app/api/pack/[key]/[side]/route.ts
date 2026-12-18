import manifest from '@/lib/collectie/studio-store.json'

const catalogue: Record<string, string[]> = manifest
export async function GET(_: Request, {params}: {params:{key:string;side:string}}) {
  const {key,side}=params
  const files=Object.prototype.hasOwnProperty.call(catalogue,key) ? catalogue[key] : []
  const image=/^[012]$/.test(side) && files[Number(side)]
  if(!image) return new Response(null,{status:404})
  try {
    const source=await fetch('https://static.selfnamed.com/store-products/'+image,{
      redirect:'error',signal:AbortSignal.timeout(8500),next:{revalidate:86400}
    })
    if(source.ok && source.headers.get('content-type')?.startsWith('image/jpeg'))
      return new Response(source.body,{headers:{'Content-Type':'image/jpeg','Cache-Control':'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400'}})
  } catch {}
  return Response.redirect('https://mauyi.nl/ontwerpen/'+key+'.webp',302)
}
