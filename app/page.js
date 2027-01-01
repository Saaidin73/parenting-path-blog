import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/data/posts';

const CATEGORIES = {
  'kenapa-anak-tak-ikut': 'Teladan',
  'handling-toddler-tantrums': 'Behavior',
  'healthy-eating-kids': 'Nutrition',
};

export default function Home() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <section className="hero">
        <h1>Tip praktikal untuk membesarkan anak yang gembira dan sihat</h1>
        <p>Nasihat ringkas berasaskan penyelidikan untuk setiap peringkat perjalanan keibubapaan anda.</p>
      </section>
      <section className="post-grid">
        {sorted.map((post) => (
          <article key={post.slug} className="post-card">
            {post.image && (
              <div className="post-card-image">
                {post.image.endsWith('.mp4') ? (
                  <video
                    className="card-video"
                    muted
                    loop
                    autoPlay
                    preload="metadata"
                    playsInline
                    src={post.image}
                  />
                ) : (
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={250}
                    className="card-img"
                  />
                )}
              </div>
            )}
            <div className="post-card-body">
              <span className="post-category">{CATEGORIES[post.slug] || 'Parenting'}</span>
              <h2><Link href={`/posts/${post.slug}`}>{post.title}</Link></h2>
              <time dateTime={post.date}>{post.date}</time>
              <p>{post.summary}</p>
              <Link href={`/posts/${post.slug}`} className="read-more">
                Read more &rarr;
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
