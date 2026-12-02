import { z } from 'zod';
import { IFetcher } from '../types/fetcher.js';

export const serializeFetcher = (fetcher: IFetcher) => ({
    ...fetcher,
    fetcherConfigSchema: z.toJSONSchema(fetcher.fetcherConfigSchema, { io: 'input' }),
});
