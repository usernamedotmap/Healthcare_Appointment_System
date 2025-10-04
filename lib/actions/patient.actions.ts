"use server";

import { Query, ID, AppwriteException, InputFile } from 'node-appwrite';
import {
  BUCKET_ID,
  DATABASE_ID,
  databases,
  ENDPOINT,
  PATIENT_ID,
  PROJECT_ID,
  storage,
  users,
} from '../appwrite.config';
import { parseStringify } from '../utils';

// Utility: Convert Blob to Buffer
const blobToBuffer = async (blob: Blob): Promise<Buffer> => {
  const arrayBuffer = await blob.arrayBuffer();
  return Buffer.from(arrayBuffer);
};

// Create a new Appwrite user
export const createUser = async (user: CreateUserParams) => {
  try {
    const newUser = await users.create(
      ID.unique(),
      user.email,
      user.phone,
      undefined,
      user.name
    );

    return parseStringify({ newUser });
  } catch (error) {
    if (error instanceof AppwriteException && error?.code === 409) {
      const existingUsers = await users.list([Query.equal('email', [user.email])]);
      return existingUsers?.users?.[0] ?? null;
    }
    throw error;
  }
};

// Get a user by ID
export const getUser = async (userId: string) => {
  try {
    console.log("userId in getUser:", userId);
    const user = await users.get(userId);
    return parseStringify(user);
  } catch (error) {
    console.error(error);
    return null;
  }
};

// Get a patient document by associated userId
export const getPatient = async (userId: string) => {
  try {
    const patients = await databases.listDocuments(
      DATABASE_ID!,
      PATIENT_ID!,
      [Query.equal('userId', userId)]
    );

    return parseStringify(patients.documents[0]);
  } catch (error) {
    console.log(error);
    return null;
  }
};

// Register a new patient with optional ID document upload
export const registerPatient = async ({
  identificationDocument,
  ...patient
}: RegisterUserParams) => {
  try {
    let file;

    if (identificationDocument) {
      const blobFile = identificationDocument.get('blobFile') as Blob;
      const fileName = identificationDocument.get('fileName') as string;

      if (blobFile && fileName) {
        const buffer = await blobToBuffer(blobFile);
        const inputFile = InputFile.fromBuffer(buffer, fileName);

        file = await storage.createFile(BUCKET_ID!, ID.unique(), inputFile);
      }
    }

    const newPatient = await databases.createDocument(
      DATABASE_ID!,
      PATIENT_ID!,
      ID.unique(),
      {
        identificationDocId: file?.$id ?? null,
        identificationDocUrl: file
          ? `${ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${file.$id}/view?project=${PROJECT_ID}`
          : null,
        ...patient,
      }
    );

    return parseStringify(newPatient);
  } catch (error) {
    console.log(error);
    return null;
  }
};
