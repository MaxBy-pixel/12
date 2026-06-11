var numbers = [5, 8, 3];

numbers[1] = 10;

console.log(numbers);

var fruits = ["Яблуко", "Банан", "Груша"];

fruits.push("Апельсин");

console.log(fruits);

var numbers = [2, 4, 6, 8, 10];
var sum = 0;

for (var i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log(sum);

var numbers = [1, 2, 3, 4, 5];

for (var i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


var words = ["Привіт", "Кіт", "JavaScript", "Море", "Програмування"];

for (var i = 0; i < words.length; i++) {
    if (words[i].length > 5) {
        console.log(words[i]);
    }
}



var numbers = [12, 7, 45, 3, 89, 21, 56, 9, 67, 34];
var max = numbers[0];

for (var i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}

console.log(max);



var numbers = [12, 7, 45, 3, 89, 21, 56, 9, 67, 34];

for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}