// function twoSum(nums: number[], target: number){
//     const map = new Map<number, number>()

//     for(let i = 0; i < nums.length; i++){
//         const searchingFor = target - nums[i]
//         if(map.has(searchingFor)){
//             return [map.get(searchingFor), i]
//         }
//         map.set(nums[i], i)
//     }
//     return []
// }

// map = [2, 0]
// map = [9, 1]
// map = [2, 1]

// console.log(twoSum([1, 9, 24, 3, 1, 12 , 4, 2], 5))

// // console.log(twoSum([2, 7, 11, 15], 9));
// twoSum([2, 7, 11, 15], 9)

// let map = new Map();

// map.set("1", "str1");    // строка в качестве ключа
// map.set(1, "num1");      // цифра как ключ
// map.set(true, "bool1");  // булево значение как ключ

// // помните, обычный объект Object приводит ключи к строкам?
// // Map сохраняет тип ключей, так что в этом случае сохранится 2 разных значения:
// console.log(map.get(true)); // "num1"
// console.log(map.get("1")); // "str1"

// console.log(map.size); // 3


// let john = { name: "John" };

// // давайте сохраним количество посещений для каждого пользователя
// let visitsCountMap = new Map();

// // объект john - это ключ для значения в объекте Map
// visitsCountMap.set(john, 123);

// console.log(visitsCountMap.get(john)); // 123
// console.log(visitsCountMap)


// let reciept = new Map([["огурец", 5010],["awd", 5040],["124", 5030],])

// for (const element of reciept.values()) {
//     console.log(element);
// }

// reciept.forEach((value, key, map) => {
//   console.log((`${key}: ${value}`));
// });

// let map = new Map();
// map.set('banana', 1);
// map.set('orange', 2);
// map.set('meat', 4);

// console.log(map.entries());

// Допустим, у нас есть массив arr.

// Создайте функцию unique(arr), которая вернёт массив уникальных, не повторяющихся значений массива arr.

// Например: