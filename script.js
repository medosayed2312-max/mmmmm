// Arrow function to check even/odd length
const checkNameLength = (name) => {
  return name.length % 2 === 0 ? "even" : "odd";
};

function checkName() {
  let name = document.getElementById("nameInput").value.trim();
  if(name === ""){
    console.log("⚠️ Please enter a name!");
  } else {
    console.log(`${name} → ${checkNameLength(name)}`);
  }
}

// For loop for multiplication table
function printTable() {
  let x = parseInt(document.getElementById("numX").value);
  let y = parseInt(document.getElementById("numY").value);

  if(isNaN(x) || isNaN(y)){
    console.log("⚠️ Please enter valid numbers!");
  } else {
    for(let i=0; i<=y; i++){
      console.log(`${i} × ${x} = ${i * x}`);
    }
  }
}
