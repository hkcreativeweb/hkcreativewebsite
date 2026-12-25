import { InstagramIcon } from '@/components/InstagramIcon'
import { instagram } from '@/data/instagram'
import { getInstagramPosts } from '@/lib/instagram'

/** Shows recent posts when INSTAGRAM_ACCESS_TOKEN is set; otherwise just the follow link. */
export async function InstagramFeed() {
  const posts = (await getInstagramPosts(6)).slice(0, 6)

  return (
    <section aria-labelledby="instagram-heading" className="wrap pb-20">
      <div className="card flex flex-col items-start justify-between gap-5 !p-8 sm:flex-row sm:items-center">
        <div>
          <h2 id="instagram-heading" className="h3">Follow my work on Instagram</h2>
          <p className="mt-1 text-sm text-body">Websites, content and behind-the-scenes from @{instagram.handle}.</p>
        </div>
        <a href={instagram.profileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <InstagramIcon /> Follow<span className="sr-only"> @{instagram.handle} (opens in a new tab)</span>
        </a>
      </div>
      {posts.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {posts.map((post) => (
            <li key={post.url}>
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="block aspect-square overflow-hidden rounded-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt={post.alt} width={600} height={600} loading="lazy" className="size-full object-cover transition-transform hover:scale-105" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
