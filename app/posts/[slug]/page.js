import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/data/posts';
import AffiliateProducts from '@/components/AffiliateProducts';

const CATEGORIES = {
  'kenapa-anak-tak-ikut': 'Teladan',
  'handling-toddler-tantrums': 'Behavior',
  'healthy-eating-kids': 'Nutrition',
};

const findPost = (slug) => posts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = findPost((await params).slug);
  return post ? { title: `${post.title} | Parenting Path`, description: post.summary } : {};
}

export default async function PostPage({ params }) {
  const post = findPost((await params).slug);
  if (!post) notFound();

  const currentIndex = posts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextPost = currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  return (
    <>
      <article className="post-article">
        <div className="post-meta">
          <span className="post-category">{CATEGORIES[post.slug] || 'Parenting'}</span>
          <time dateTime={post.date}>{post.date}</time>
        </div>
        {post.image && post.image.endsWith('.mp4') ? (
          <div className="post-featured-video">
            <video
              controls
              autoPlay
              muted
              loop
              className="featured-video"
              preload="auto"
              playsInline
              src={post.image}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        ) : post.image ? (
          <div className="post-featured-image">
            <Image
              src={post.image}
              alt={post.title}
              width={672}
              height={420}
              className="featured-img"
              priority
            />
          </div>
        ) : null}
        <h1>{post.title}</h1>
        <div className="post-body">
          {post.body.map((text, i) => (
            <p key={i} className={i === 0 ? 'post-intro' : ''}>{text}</p>
          ))}
        </div>
      </article>
      <AffiliateProducts ids={post.productIds} />
      <nav className="post-navigation">
        {prevPost ? (
          <Link href={`/posts/${prevPost.slug}`} className="post-nav-link prev">
            <span className="nav-label">&larr; Previous</span>
            <span className="nav-title">{prevPost.title}</span>
          </Link>
        ) : <div />}
        {nextPost ? (
          <Link href={`/posts/${nextPost.slug}`} className="post-nav-link next">
            <span className="nav-label">Next &rarr;</span>
            <span className="nav-title">{nextPost.title}</span>
          </Link>
        ) : <div />}
      </nav>
    </>
  );
}
