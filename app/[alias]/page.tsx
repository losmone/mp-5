import { getUrlFromAlias } from "@/lib/getUrlFromAlias";
import { redirect, notFound } from "next/navigation";

interface RedirectPageProps {
  params: Promise<{ alias: string }>;
}

export default async function RedirectPage({ params }: RedirectPageProps) {
  const { alias } = await params;
  const linkData = await getUrlFromAlias(alias);

  if (!linkData) {
    notFound();
  }

  redirect(linkData.url);

  return null; // This  line is never reached
}