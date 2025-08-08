export function asyncGreet(name) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Hello async, ${name}!`);
    }, 1000);
  });
}

export function asyncFarewell(name) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Goodbye async, ${name}!`);
    }, 1000);
  });
}
