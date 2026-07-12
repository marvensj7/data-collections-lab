// Parts 1 & 2: Refactored CSV parser
let data = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor's Assistant,26";

let rows = [];   // the parent array — each element will be one row array
let row = [];    // cells collected for the current row
let cell = "";   // characters of the cell we're building

for (const char of data) {
  if (char === ",") {
    row.push(cell);
    cell = "";
  } else if (char === "\n") {
    row.push(cell);
    rows.push(row);   // CHANGED: store the row instead of logging it
    row = [];
    cell = "";
  } else {
    cell += char;
  }
}
row.push(cell);   
rows.push(row);   

// The number of columns, calculated dynamically from the heading row
const numColumns = rows[0].length;

console.log(rows);
console.log("Columns per row:", numColumns);


// Part 3: Transform rows into objects 
const headings = rows[0];  // ["ID", "Name", "Occupation", "Age"]
let people = [];           // will hold one object per data row

for (let i = 1; i < rows.length; i++) {   // start at 1 to SKIP the heading row
  let obj = {};

  for (let j = 0; j < numColumns; j++) {
    const key = headings[j].toLowerCase(); // ID to id
    obj[key] = rows[i][j];                
  }

  people.push(obj);
}

console.log(people);


// Part 4: Sorting and manipulating
people.pop();  

people.splice(1, 0, { id: "48", name: "Barry", occupation: "Runner", age: "25" });

people.push({ id: "7", name: "Bilbo", occupation: "None", age: "111" });

console.log(people);  

// Average age, using a loop
let totalAge = 0;
for (const person of people) {
  totalAge += Number(person.age); 
}
const averageAge = totalAge / people.length;
console.log("Average age:", averageAge);


// Part 5: Objects to CSV string
let csvOutput = headings.join(",");  

for (const person of people) {
  const values = Object.values(person); 
  csvOutput += "\n" + values.join(","); 
}

console.log(csvOutput);