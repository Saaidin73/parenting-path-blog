import Image from 'next/image';
import { products } from '@/data/products';

export default function AffiliateProducts({ ids = [] }) {
  const items = ids.filter((id) => products[id]).map((id) => ({ id, ...products[id] }));
  if (items.length === 0) return null;

  return (
    <aside className="products-section" aria-labelledby="products-title">
      <div className="products-header">
        <h2 id="products-title">Recommended for this post</h2>
        <p className="disclosure">
          These are affiliate links. We may earn a commission if you buy, at no extra cost to you.
        </p>
      </div>
      <div className="products-grid">
        {items.map((p) => (
          <div key={p.id} className="product-card">
            {p.image && (
              <div className="product-card-image">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={200}
                  height={200}
                  className="prod-img"
                />
              </div>
            )}
            <div className="product-card-content">
              <h3>{p.name}</h3>
              <p>{p.note}</p>
            </div>
            <a href={p.url} target="_blank" rel="sponsored nofollow noopener" className="product-btn">
              View product
            </a>
          </div>
        ))}
      </div>
    </aside>
  );
}
