let car = `{
  "brand": "BMW",
  "year": 2020,
  "color": "black"
}`;

let carObj = JSON.parse(car);

carObj.color = "red";

carObj.owner = "Aslan";

let newCarJSON = JSON.stringify(carObj);

console.log(newCarJSON);
