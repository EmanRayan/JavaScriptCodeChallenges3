import { syncFunc, asyncFunc } from './module24.js';

console.log(syncFunc());

asyncFunc().then(console.log);
