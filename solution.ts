const formatValue = (
  input: string | number | boolean
): string | number | boolean => {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else {
    return !input;
  }
};

const getLength = (input: string | any[]): number => {
  const isInputArr = Array.isArray(input);
  if (typeof input === "string") {
    return input.length;
  }
  if (isInputArr) {
    return input.length;
  }

  return 0;
};

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

const filterByRating = (
  arr: {
    title: string;
    rating: number;
  }[]
): {
  title: string;
  rating: number;
}[] => {
  const filterBookRating = arr.filter(
    (book) => book.rating >= 4 && book.rating <= 5
  );

  return filterBookRating;
};

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (arr: User[]): User[] => {
  const filterUsers = arr.filter((user) => user.isActive === true);
  return filterUsers;
};

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (obj: Book) => {
  const isYesOrNo = obj.isAvailable ? "Yes" : "No";

  console.log(
    `Title: ${obj.title}, Author: ${obj.author}, Published: ${obj.publishedYear}, Available: ${isYesOrNo}`
  );
};

const getUniqueValues = (
  arr1: (string | number)[],
  arr2: (string | number)[]
): (string | number)[] => {
  const newArray = [...arr1, ...arr2];

  const uniqueArray: (string | number)[] = [];
  for (let i = 0; i < newArray.length; i++) {
    let double = false;
    for (let j = 0; j < uniqueArray.length; j++) {
      if (uniqueArray[j] === newArray[i]) {
        double = true;
      }
    }

    if (!double) {
      uniqueArray[uniqueArray.length] = newArray[i];
    }
  }

  return uniqueArray;
};

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};
const calculateTotalPrice = (products: Product[]): number => {
  if (products) {
    return products.reduce((total, product) => {
      const discount = (product?.discount || 0) / 100;
      const totalPrice = product.price * product.quantity;
      const discountAmount = totalPrice - totalPrice * discount;
      return total + discountAmount;
    }, 0);
  }
  return 0;
};
