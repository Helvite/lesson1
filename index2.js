let users = [
    {
        name: "Maga",
        age: 23
    },
    {
        name: "Alex",
        age: 33
    },
    {
        name: "Musa",
        age: 53
    }
    
]


let cars = [
    {
        marka: "BMW",
        model: "x5",
        year: 3243
    },
    {
        marka: "Geely",
        model: "9",
        year: 2222
    },
    
]

for (let i = 0; i < cars.length; i++){
    console.log(cars[i]["marka"])
}