import { asyncGreet, asyncFarewell } from './module20.js';

(async () => {
  console.log(await asyncGreet("Eman"));
  console.log(await asyncFarewell("Eman"));
})();
