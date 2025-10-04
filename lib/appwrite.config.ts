import * as sdk from 'node-appwrite';


// function requireEnv(name: string): string {
//   const value = process.env[name];
//   if (!value) {
//     throw new Error(`Missing environment variable: ${name}`);
//   }
//   return value;
// }

// export const PROJECT_ID = requireEnv('NEXT_PUBLIC_APPWRITE_PROJECT_ID');
// export const PROJECT_NAME = requireEnv('NEXT_PUBLIC_APPWRITE_PROJECT_NAME');
// export const ENDPOINT = requireEnv('NEXT_PUBLIC_APPWRITE_ENDPOINT');
// export const API_KEY = requireEnv('API_KEY');
// export const DATABASE_ID = requireEnv('DATABASE_ID');
// export const BUCKET_ID = requireEnv('STORAGE_ID');
// export const DOCTOR_ID = requireEnv('DOCTOR_ID');
// export const PATIENT_ID = requireEnv('PATIENT_ID');
// export const APPOINTMENT_ID = requireEnv('APPOINTMENT_ID');



export const {
  NEXT_PUBLIC_APPWRITE_PROJECT_ID: PROJECT_ID,
  NEXT_PUBLIC_APPWRITE_PROJECT_NAME: PROJECT_NAME,
  NEXT_PUBLIC_APPWRITE_ENDPOINT: ENDPOINT,
  API_KEY,
  DATABASE_ID,
  STORAGE_ID: BUCKET_ID,
  DOCTOR_ID,
  PATIENT_ID,
  APPOINTMENT_ID,
} = process.env;


const client = new sdk.Client();

client.setEndpoint(ENDPOINT!)
  .setProject(PROJECT_ID!)
  .setKey(API_KEY!);


export const databases = new sdk.Databases(client);
export const storage = new sdk.Storage(client);
export const messaging = new sdk.Messaging(client);
export const users = new sdk.Users(client);