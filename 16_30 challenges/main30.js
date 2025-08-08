import { fetchData } from './module30.js';

(async () => {
  const data = await fetchData();
  console.log("Data received:", data);
})();
