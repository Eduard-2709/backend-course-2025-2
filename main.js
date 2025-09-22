// main.js - Програма для конструювання URL НБУ API (Варіант 1)

// Константи для Варіанту 1
const currency = "USD";
const date_from = "20220707";
const date_to = "20220719";

// Створення об'єкта URL з базовим адресом НБУ
const url = new URL("https://bank.gov.ua/");

// Додавання шляху до API
url.pathname = "NBUStatService/v1/statdirectory/exchangenew";

// Додавання параметрів через SearchParams
url.searchParams.set("valcode", currency);
url.searchParams.set("date", date_from);
url.searchParams.set("endate", date_to);
url.searchParams.set("json", "");

// Виведення URL у консоль
console.log(url.toString());