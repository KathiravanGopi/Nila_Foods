import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchFeaturedProducts } from '../store/slices/productSlice';
import { fetchCategories } from '../store/slices/categorySlice';
import ProductGrid from '../components/product/ProductGrid';
import Loader from '../components/common/Loader';

const HomePage = () => {
  const dispatch = useAppDispatch();

  const { featuredProducts, loading } = useAppSelector(
    (state) => state.products
  );

  const { categories } = useAppSelector(
    (state) => state.categories
  );

  useEffect(() => {
    dispatch(fetchFeaturedProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <>
      {/* HERO */}
      <section
        style={{
          position: 'relative',
          minHeight: '620px',
          overflow: 'hidden',
          marginBottom: '4rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'transparent',
        }}
      >
        {/* HERO CONTENT */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            textAlign: 'center',
            maxWidth: '850px',
            padding: '2rem',
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 16px',
              borderRadius: '999px',
              background: 'rgba(10, 15, 12, 0.85)',
              border: '1px solid rgba(172,255,159,0.25)',
              color: '#ffffff',
              fontSize: '0.9rem',
              marginBottom: '2rem',
              backdropFilter: 'blur(10px)',
            }}
          >
            <span
              style={{
                background: '#ffffff',
                color: '#111111',
                padding: '4px 10px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.75rem',
              }}
            >
              NEW
            </span>

            Naturally better wellness
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              lineHeight: 1.02,
              fontWeight: 700,
              color: '#ffffff',
              margin: 0,
              marginBottom: '1.5rem',
              letterSpacing: '-3px',
              textShadow: '0 4px 30px rgba(0,0,0,0.6)',
            }}
          >
            Natural health,
            <br />
            naturally yours.
          </h1>

          {/* Description */}
          <p
            style={{
              color: 'rgba(255,255,255,0.72)',
              fontSize: '1.15rem',
              maxWidth: '650px',
              margin: '0 auto 2rem',
              lineHeight: 1.6,
            }}
          >
            Premium natural powders, essential oils, and wellness
            products for a healthier everyday life.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <Link
              to="/products"
              style={{
                padding: '14px 28px',
                borderRadius: '12px',
                background: '#ffffff',
                color: '#111111',
                fontSize: '1rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Shop Now
            </Link>

            <a
              href="#categories"
              style={{
                padding: '14px 28px',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(10,15,12,0.8)',
                color: '#ffffff',
                fontSize: '1rem',
                fontWeight: 500,
                textDecoration: 'none',
                backdropFilter: 'blur(10px)',
              }}
            >
              Explore Categories
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      {categories.length > 0 && (
        <section
          id="categories"
          style={{
            maxWidth: '1200px',
            margin: '0 auto 5rem',
            padding: '0 2rem',
          }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <p
              style={{
                color: '#acff9f',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
              }}
            >
              Explore
            </p>

            <h2
              style={{
                color: '#ffffff',
                fontSize: '2.2rem',
                margin: 0,
              }}
            >
              Shop by Category
            </h2>
          </div>

          <div className="grid grid-4">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/products?category=${cat._id}`}
                style={{
                  padding: '1.5rem',
                  background: 'rgba(10, 15, 12, 0.72)',
                  border: '1px solid rgba(172,255,159,0.12)',
                  borderRadius: '18px',
                  textAlign: 'center',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                  textDecoration: 'none',
                  color: '#ffffff',
                  backdropFilter: 'blur(10px)',
                  transition: 'transform 0.2s ease',
                }}
              >
                <span style={{ fontSize: '2rem' }}>🌿</span>

                <h3
                  style={{
                    marginTop: '0.75rem',
                    marginBottom: 0,
                    color: '#ffffff',
                  }}
                >
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* FEATURED PRODUCTS */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 2rem 5rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'end',
            marginBottom: '2rem',
          }}
        >
          <div>
            <p
              style={{
                color: '#acff9f',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '2px',
                marginBottom: '0.5rem',
                textTransform: 'uppercase',
              }}
            >
              Curated for you
            </p>

            <h2
              style={{
                color: '#ffffff',
                fontSize: '2.2rem',
                margin: 0,
              }}
            >
              Featured Products
            </h2>
          </div>

          <Link
            to="/products"
            style={{
              color: '#acff9f',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            View all →
          </Link>
        </div>

        <div
          style={{
            background: 'rgba(8, 12, 10, 0.55)',
            border: '1px solid rgba(172,255,159,0.1)',
            borderRadius: '20px',
            padding: '2rem',
            backdropFilter: 'blur(8px)',
          }}
        >
          {loading ? (
            <Loader />
          ) : (
            <ProductGrid products={featuredProducts} />
          )}
        </div>
      </section>
    </>
  );
};

export default HomePage;