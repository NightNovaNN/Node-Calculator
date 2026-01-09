#!/usr/bin/env node

const args = process.argv.slice(2);

if (args.length < 2) {
  console.log("Usage: node index.js <number> <op> [number]");
  process.exit(1);
}

const x = Number(args[0]);
const op = args[1];
const arg = args[2] !== undefined ? Number(args[2]) : null;

/* ---------- helpers ---------- */

function fac(n) {
  if (!Number.isInteger(n) || n < 0) {
    console.log("Factorial needs a non-negative integer");
    process.exit(1);
  }

  let r = 1n;
  for (let i = 2n; i <= BigInt(n); i++) r *= i;
  return r;
}

function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

/* ---------- ops table ---------- */

const ops = {
  s: x => `${x}^2 = ${x * x}`,
  "+": (x, y) => `${x} + ${y} = ${x + y}`,
  "-": (x, y) => `${x} - ${y} = ${x - y}`,
  "*": (x, y) => `${x} * ${y} = ${x * y}`,
  "/": (x, y) => {
    if (y === 0) return "Error: division by zero";
    return `${x} / ${y} = ${x / y}`;
  },
  "%": (x, y) => `${x} % ${y} = ${x % y}`,
  pow: (x, y) => `${x} ^ ${y} = ${x ** y}`,
  fac: x => `${x}! = ${fac(x)}`,
  gcd: (x, y) => `gcd(${x}, ${y}) = ${gcd(x, y)}`,
  lcm: (x, y) => `lcm(${x}, ${y}) = ${lcm(x, y)}`,
  sqrt: x => `sqrt(${x}) = ${Math.sqrt(x)}`,
  abs: x => `abs(${x}) = ${Math.abs(x)}`,
  sin: x => `sin(${x}) = ${Math.sin(x)}`,
  cos: x => `cos(${x}) = ${Math.cos(x)}`,
  tan: x => `tan(${x}) = ${Math.tan(x)}`,
};

/* ---------- execution ---------- */

if (!ops[op]) {
  console.log("Unknown operation");
  process.exit(1);
}

const output = arg === null ? ops[op](x) : ops[op](x, arg);
console.log(output);
