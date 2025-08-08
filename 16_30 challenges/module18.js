export default function greet(name) {
  return `Hello from default export, ${name}!`;
}

export function farewell(name) {
  return `Goodbye from named export, ${name}!`;
}
