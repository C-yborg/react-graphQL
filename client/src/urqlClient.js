import { createClient } from 'urql';

// 连接本地 Apollo Server
export const client = createClient({
  url: 'http://localhost:4000/',
});
