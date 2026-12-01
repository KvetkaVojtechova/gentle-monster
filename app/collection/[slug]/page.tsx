import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/ProductView";
import { collection, getPiece } from "@/lib/collection";

export function generateStaticParams() {
  return collection.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collection/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPiece(slug);
  return { title: piece ? `${piece.code} ${piece.name} — Deconstruction concept` : "Not found" };
}

export default async function Page({ params }: PageProps<"/collection/[slug]">) {
  const { slug } = await params;
  const index = collection.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const prev = collection[(index - 1 + collection.length) % collection.length];
  const next = collection[(index + 1) % collection.length];
  return <ProductView piece={collection[index]} prev={prev} next={next} />;
}
