import { Vuplicity } from '@vuplicitychecks/sdk';

let client: Vuplicity | null = null;

export const getVuplicityClient = (): Vuplicity => {
  if (client) return client;

  const apiKey = process.env.VUPLICITY_API_KEY || '';
  if (!apiKey.trim()) {
    throw new Error('VUPLICITY_API_KEY is required.');
  }

  client = new Vuplicity(apiKey, {
    baseUrl: process.env.VUPLICITY_API_BASE_URL,
  });
  return client;
};
