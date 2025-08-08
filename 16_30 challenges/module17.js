const myModule = (function() {
  function greet(name) {
    return `Hello from module17, ${name}!`;
  }

  function farewell(name) {
    return `Goodbye from module17, ${name}!`;
  }

  return {
    greet,
    farewell
  };
})();

export const greet = myModule.greet;
export const farewell = myModule.farewell;
