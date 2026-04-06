"use server";
import getCollection, { LINKS_COLLECTION } from "@/db";

export async function createShortLink(url: string, alias: string) {
    // Dans createShortLink
    try {
        new URL(url); // Verify if the format is a valid URL (e.g., https://...)
    } catch (e) {
        throw new Error("The URL provided is not valid.");
    }
    const linksCollection = await getCollection(LINKS_COLLECTION);

    // Verify if the alias is already used (Requirement 3 of the project)
    const existing = await linksCollection.findOne({ alias: alias });
    if (existing) {
        throw new Error("This alias is already used. Please choose another one.");
    }

    // Prepare the new link object to be inserted into the database
    const newLink = {
        url: url,
        alias: alias,
    };

    // Insert the new link into the database
    const res = await linksCollection.insertOne({ ...newLink });

    if (!res.acknowledged) {
        throw new Error("The insertion into the database failed.");
    }

    // Return the object with its MongoDB ID converted to a string
    return { ...newLink, id: res.insertedId.toHexString() };
}