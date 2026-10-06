"use strict"
{
  // Sort
  console.log(" =============== SORT MENOR A MAYOR =============== ")
  let myNumbers = [100,5,15,1,99];
  myNumbers.sort((a,b) => a - b);
  console.log(myNumbers);

  console.log(" ============= SORT MENOR A MAYOR (if) ============ ")
  let myNumbers2 = [100,5,15,1,99];
  myNumbers2.sort((a,b) => {
    if (a<b) return -1;
    if (a>b) return 1;
    return 0;
  });
  console.log(myNumbers2);
  
  console.log(" ============ SORT MENOR A MAYOR (ter) ============ ")
  let myNumbers3 = [100,5,15,1,99];
  myNumbers3.sort((a,b) => a<b?-1:1);
  console.log(myNumbers3);

  console.log("");
  console.log(" ============== SORT MENOR A MAYOR =============== ")
  let myNumbers4 = [100,5,15,1,99];
  myNumbers4.sort((a,b) => a - b);
  console.log(myNumbers4);

  console.log(" ============ SORT MAYOR A MENOR (if) ============ ")
  let myNumbers5 = [100,5,15,1,99];
  myNumbers5.sort((a,b) => {
    if (a<b) return 1;
    if (a>b) return -1;
    return 0;
  });
  console.log(myNumbers5);

  console.log(" ============ SORT MAYOR A MENOR (ter) ============ ")
  let myNumbers6 = [100,5,15,1,99];
  myNumbers6.sort((a,b) => a>b?-1:1);
  console.log(myNumbers6);

  // Nombres
  console.log("");
  console.log(" =============== NOMBRES MENOR A MAYOR ============= ")
  let myNames = ["Leto", "Sandra", "Maria", "María", "Candela"];
  myNames.sort();
  console.log(myNames);
  
  // Usar mejor este que el otro
  console.log(" ========== NOMBRES MENOR A MAYOR (compare) ======== ")
  let myNames2 = ["Leto", "Sandra", "Maria", "María", "Candela"];
  myNames2.sort((a,b) => a.localeCompare(b));
  console.log(myNames2);

  console.log(" ========== NOMBRES MAYOR A MENOR (compare) ======== ")
  let myNames3 = ["Leto", "Sandra", "Maria", "María", "Candela"];
  myNames3.sort((a,b) => b.localeCompare(a));
  console.log(myNames3);
}