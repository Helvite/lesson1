// 1
let emails = [
    'alexander@mail.ru',
    'maria@yandex.ru',
    'ivan.petrov@gmail.com',
    'k@list.ru',
    'sergey2024@bk.ru'
  ];

function maskEmails(list) {
    let result = [];
  
    for (let i = 0; i < list.length; i++) {
      let parts = list[i].split('@');
      let login = parts[0];
      let domain = parts[1];
  
      let masked = login.slice(0, 2) + '***@' + domain;
      result.push(masked);
    }
  
    return result;
}
  
console.log(maskEmails(emails));

// 2
let files = [
    'document.pdf',
    'photo.jpeg',
    'archive.tar.gz',
    'script.js',
    'data'
  ]

function fileFunc(files) {
    let massiv = [];

    for (let file of files) {
      let last_index = file.lastIndexOf('.');
      
      if (last_index === -1) {
        massiv.push(file);
      } else {
        massiv.push(`${file.slice(0, last_index)}.***`);
      }
    }
  
    return massiv;
  }

console.log(fileFunc(files))

// 3
let products = [
    'Скидка 20% на всё',
    'Телевизор - 15%',
    'Скидка на доставку',
    'Ноутбук',
    'Скидка 50%',
    'Телефон - 10%'
  ]

function countProducts(products){
    let discaunt = 0
    let persent = 0

    for (let item of products){
        if (item.includes("Скидка")){
            discaunt++
        }
        if (item.includes("%")){
            persent++
        }
    }
    console.log([discaunt, persent])
}

countProducts(products)

// 4
function greetUser(name){
    if (name[0] === name[0].toUpperCase()){
        console.log(`Здравствуйте, ${name}!`);
    } else {
        console.log(`Привет, ${name}!`);
      }
    }

greetUser("Anna")

// 5
function daysUntilWeekend(){
    let day = new Date().getDay()
    if (day == 0 && day == 6){
        console.log("Ура, выходной!")
    }
    else if(day == 5){
        console.log('Завтра выходной!')
    }
    else{
        if (day == 1){
            console.log("До выходных осталось: " + 5)
        }
        else if(day == 2){
            console.log("До выходных осталось: " + 4)
        }
        else if(day == 3){
            console.log("До выходных осталось: " + 3)
        }
        else if(day == 4){
            console.log("До выходных осталось: " + 2)
        }
        else if(day == 5){
            console.log("До выходных осталось: " + 1)
        }
    }
}

daysUntilWeekend()


