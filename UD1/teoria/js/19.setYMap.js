"use strict"
{
  let mySet = new Set();
  mySet.add(1);
  mySet.add(2);
  mySet.add(3);
  mySet.add({});
  mySet.add({});
  mySet.add("Mmmmmm dias");
  console.log("\n--- SET ---")
  console.log(mySet);

  console.log("\n--- FOREACH ---")
  mySet.forEach(e => console.log(e));

  console.log("\n--- FOROF ---")
  for (const e of mySet) {
    console.log(e);
  }

  console.log("\n--- FOREACH mySet2 ---")
  let myArray = new Array(1, 2, 3, 3, "Hola", "Hola");
  let mySet2 = new Set(myArray);
  mySet2.forEach(e => console.log(e));

  console.log("\n--- FOREACH myArray2 ---")
  let myArray2 = new Array(mySet);
  myArray2.forEach(e => console.log(e));

  console.log("\n--- mySet.size ---")
  console.log(mySet.size);

  console.log("\n--- mySet.has(1) ---")
  console.log(mySet.has(1));

  console.log("\n--- mySet.delete(1) y mySet.has(1) ---")
  mySet.delete(1);
  console.log(mySet.has(1));

  console.log("\n--- mySet.clear() ---")
  mySet.clear();
  console.log(mySet);

  // MAP
  let myMap = new Map();
  myMap.set("name", "Luigi");
  myMap.set("lastName", "Mario");
  myMap.set("age", 24);

  console.log("\n--- myMap ---")
  console.log(myMap);

  console.log("\n--- myMap.size ---")
  console.log(myMap.size);

  console.log('\n--- myMap.has("email") y myMap.has("name") ---')
  console.log(myMap.has("email"));
  console.log(myMap.has("name"));

  console.log('\n--- myMap.get("name") ---')
  console.log(myMap.get("name"));

  console.log('\n--- myMap.set("name", "Mario") ---')
  console.log(myMap.set("name", "Mario"));
  console.log(myMap.get("name"));

  console.log('\n--- myMap.set({}, 10) y myMap.set(true, 50) ---')
  console.log(myMap.set({}, 10));
  console.log(myMap.set(true, 50));

  console.log('\n--- myMap.forEach() ---')
  myMap.forEach((v, k) => console.log(`${k} => ${v}`));

  console.log('\n--- forOf myMap ---')
  for(let [k, v] of myMap) {
    console.log(`${k} => ${v}`);
  }

  let myMap2 = new Map([
    ["name", "Andrés"],
    ["surname", "Alguacil"],
    ["age", 31]
  ]);

  console.log('\n--- myMap2 ---');
  console.log(myMap2);
}