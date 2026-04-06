import { getUrlFromAlias } from "@/lib/getUrlFromAlias";
import { redirect, notFound } from "next/navigation";

// On définit params comme une Promise
interface RedirectPageProps {
  params: Promise<{ alias: string }>;
}

export default async function RedirectPage({ params }: RedirectPageProps) {
  // --- LA CORRECTION EST ICI ---
  // On ajoute "await" devant params pour récupérer les données
  const { alias } = await params;

  // Le reste du code reste le même
  const linkData = await getUrlFromAlias(alias);

  if (!linkData) {
    notFound();
  }

  // Redirection vers l'URL externe
  redirect(linkData.url);

  return null;
}