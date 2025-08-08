export async function fetchData() {
  // Simulate API delay
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Fake API data");
    }, 1500);
  });
}
