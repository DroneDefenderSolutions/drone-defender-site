'use server';

/* Returns the document address only for the right key. The key lives in the CAPABILITY_KEY
   environment variable (.env.local here, project settings in Vercel). Without it, nothing opens. */
export async function verifyKey(key: string): Promise<string | null> {
    const expected = process.env.CAPABILITY_KEY;
    return expected && key === expected ? '/documents/capability-statement.pdf' : null;
}
