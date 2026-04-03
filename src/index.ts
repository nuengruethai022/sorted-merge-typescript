import { merge } from "./merge";

function main() {
  const collection1 = [9, 7, 5, 3, 1]; // sorted from max to min
  const collection2 = [0, 2, 4, 6, 8]; // sorted from min to max
  const collection3 = [1, 3, 5, 7, 9]; // sorted from min to max

  const merged = merge(collection1, collection2, collection3);

 
  console.log("Merged ascending:", merged);
}

main();

