import { HashMap } from "./HashMap.js";
const map = new HashMap();
map.set("a", "apple");
map.set("q", "queen");

console.log(map.get("a")); // should be: apple
console.log(map.get("q")); // should be: queen
console.log(map.buckets[1]); // should show both nodes
