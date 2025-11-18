## ১। What is the use of enums in TypeScript? Provide an example of a numeric and string enum .

### Enum

টাইপস্ক্রিপ্ট এ enum হচ্ছে টাইপ যাকে সাধারণত প্রয়োজন অনুযায়ী মান হিসেবেও ব্যাবহার করা যায় । এর সাহায্য অনেকগুলো মানকে একসাথে রাখা যায় ।

উদাহরণ:

### Numeric enum

<pre>
enum Values {
One= 1,
Two=2,
Three= 3
}
</pre>

### String enum

<pre>

enum UserRoles{
Admin="Admin",
Editor= "Editor",
Viewer="Viewer"
}
</pre>

## ২। Provide an example of using union and intersection types in TypeScript.

### Union

টাইপস্ক্রিপ্ট এ union হচ্ছে একটি টাইপ । এর সাহায্যে ভেরিয়েবল কিংবা ফাংশনের প্যারামিটারে এবং সম্ভাব্য আউটপুট এর এক এর অধিক টাইপ ব্যবহার করা যায় ।

### Example

<pre>
type StringOrNumber = string | number;
const unionExample = (input: StringOrNumber) => {
if (typeof input === "string") {
console.log("This is String");
}
if (typeof input === "number") {
console.log("This is number");
}
};
</pre>

### Intersection

টাইপস্ক্রিপ্টে intersection ও একটি টাইপ । এটি একের অধিক টাইপকে একসাথে করে একটি টাইপে রুপান্তর করে।

### Example

<pre>
type Employee = {
id: string;
name: string;
phoneNo: string;
};

type Manager = {
designation: string;
teamSize: number;
};

type EmployeeManager = Employee & Manager;

const UserOne: EmployeeManager = {
id: "123",
name: "Rakibul",
phoneNo: "01712456765",
designation: "manager",
teamSize: 20,
};
</pre>
