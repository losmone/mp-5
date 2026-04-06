import getCollection, { LINKS_COLLECTION } from "@/db";

export async function getUrlFromAlias(alias: string) {
  const linksCollection = await getCollection(LINKS_COLLECTION);
  
  // research for the alias in the database
  const linkData = await linksCollection.findOne({ alias: alias });

  if (!linkData) {
    return null;
  }

  return {
    url: linkData.url,
    alias: linkData.alias,
  };
}