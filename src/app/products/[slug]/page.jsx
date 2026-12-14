import { notFound } from 'next/navigation';
import { products, getProduct } from '@/data/portfolio';
import CaseStudy from '@/components/CaseStudy';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const title = `${product.title} case study`;
  return {
    title,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${title} | Kevin Kiragu`,
      description: product.summary,
      url: `/products/${product.slug}`,
      images: [{ url: product.cover.src, width: 1600, height: 1000, alt: product.cover.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Kevin Kiragu`,
      description: product.summary,
      images: [product.cover.src],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  if (!getProduct(slug)) notFound();
  return <CaseStudy slug={slug} />;
}
