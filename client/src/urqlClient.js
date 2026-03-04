import { createClient, cacheExchange, fetchExchange } from 'urql';

// 连接本地 Apollo Server
export const client = createClient({
  url: 'http://localhost:4000/',
  exchanges: [cacheExchange, fetchExchange],
  fetchOptions: {
    headers: { 'content-type': 'application/json' },
  },
});
