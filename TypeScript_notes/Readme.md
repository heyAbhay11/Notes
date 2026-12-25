
# TypeScript Basics

This repository contains my TypeScript learning notes, covering basic data types, arrays, tuples, enums, special types, and union types with examples.

## Table of Contents

- [Primitive Types](#primitive-types)
- [Arrays](#arrays)
- [Tuple](#tuple)
- [Enum](#enum)
- [Any](#any)
- [Unknown](#unknown)
- [Never](#never)
- [Union Types](#union-types)

---

## Primitive Types

Primitive types represent basic values in TypeScript.

### 1. String

Used to store textual data.

```ts
let name: string = "John";
let city: string = "Chandigarh";
```

### 2. Number

Used to store integer and decimal values.

```ts
let age: number = 21;
let price: number = 499.99;
```

### 3. Boolean

Used to store either `true` or `false`.

```ts
let isLoggedIn: boolean = true;
let isAdmin: boolean = false;
```

### 4. Undefined

Represents a value that has not been assigned.

```ts
let username: undefined = undefined;
```

### 5. Null

Represents an intentionally empty value.

```ts
let selectedUser: null = null;
```

### 6. BigInt

Used to store very large integer values.

```ts
let largeNumber: bigint = 12345678901234567890n;
```

### 7. Symbol

Used to create unique identifiers.

```ts
let id: symbol = Symbol("id");
```

---

## Arrays

An array is used to store multiple values of a specific type.

### Number Array

```ts
let numbers: number[] = [10, 20, 30, 40, 50];
```

### String Array

```ts
let fruits: string[] = ["Apple", "Mango", "Banana"];
```

### Boolean Array

```ts
let status: boolean[] = [true, false, true];
```

### Alternative Array Syntax

We can also define arrays using the `Array<type>` syntax.

```ts
let marks: Array<number> = [80, 90, 75];
let names: Array<string> = ["John", "David", "Alex"];
```

### Adding Values to an Array

```ts
let colors: string[] = ["Red", "Blue"];

colors.push("Green");

console.log(colors);
// ["Red", "Blue", "Green"]
```

TypeScript will give an error if we add a value of the wrong type.

```ts
let numbers: number[] = [10, 20, 30];

numbers.push(40);      // Valid
// numbers.push("50"); // Error
```

---

## Tuple

A tuple is a special type of array that defines the type of each position.

Unlike a regular array, a tuple can have different types at specific positions.

### Example

```ts
let user: [string, number, boolean] = [
  "John",
  21,
  true
];
```

Here:

- First position: string
- Second position: number
- Third position: boolean

### Accessing Tuple Values

```ts
console.log(user[0]); // John
console.log(user[1]); // 21
console.log(user[2]); // true
```

### Invalid Tuple

```ts
// Error: Incorrect order of types
// let user: [string, number] = [21, "John"];
```

### Real-World Example

```ts
let product: [number, string, number] = [
  101,
  "Laptop",
  45000
];
```

### Array vs Tuple

| Array | Tuple |
|-------|-------|
| Usually stores values of the same type | Can store different types |
| No fixed length | Defines a length by default |
| Position does not usually determine type | Position determines the expected type |
| `number[]` | `[string, number]` |

---

## Enum

An enum is used to define a set of named constants.

It is useful when we want to restrict a value to a predefined set of options.

### 1. Numeric Enum

By default, numeric enums start from 0.

```ts
enum Direction {
  North,
  South,
  East,
  West
}

console.log(Direction.North); // 0
console.log(Direction.South); // 1
console.log(Direction.East);  // 2
console.log(Direction.West);  // 3
```

We can also assign a starting value.

```ts
enum StatusCode {
  Success = 200,
  NotFound = 404,
  ServerError = 500
}

console.log(StatusCode.Success); // 200
```

### 2. String Enum

A string enum uses string values instead of numbers.

```ts
enum UserRole {
  Admin = "ADMIN",
  User = "USER",
  Editor = "EDITOR"
}

let role: UserRole = UserRole.Admin;

console.log(role); // ADMIN
```

### Real-World Example

```ts
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED"
}

let order: OrderStatus = OrderStatus.Shipped;
```

---

## Any

The `any` type allows a variable to hold values of any type and disables type checking for operations on that value.

### Example

```ts
let value: any = "Hello";

value = 100;
value = true;
value = [1, 2, 3];
```

All of these assignments are allowed.

### Problem with Any

```ts
let data: any = 100;

data.toUpperCase();
```

TypeScript will allow this, but it can cause a runtime error because a number does not have a `toUpperCase()` method.

**Recommendation:** Avoid using `any` unnecessarily because it removes the benefits of type safety.

---

## Unknown

The `unknown` type can hold any value, just like `any`, but it requires type checking before performing type-specific operations.

### Example

```ts
let data: unknown = "Hello";

// Error: Type is unknown
// console.log(data.toUpperCase());
```

### Using Type Narrowing

```ts
let data: unknown = "Hello";

if (typeof data === "string") {
  console.log(data.toUpperCase());
}
```

Output:

```text
HELLO
```

### Real-World Example

```ts
function printLength(value: unknown): void {
  if (typeof value === "string") {
    console.log(value.length);
  }
}

printLength("TypeScript");
```

### Any vs Unknown

| Any | Unknown |
|-----|---------|
| Allows any value | Allows any value |
| Skips type checking | Requires type checking before type-specific operations |
| Less type-safe | More type-safe |
| Can cause unexpected runtime errors | Helps prevent incorrect operations |

---

## Never

The `never` type represents a value that should never occur.

It is commonly used in functions that always throw an error or never complete normally.

### Example 1: Throwing an Error

```ts
function throwError(message: string): never {
  throw new Error(message);
}
```

This function never returns a value normally because it always throws an error.

### Example 2: Infinite Loop

```ts
function infiniteLoop(): never {
  while (true) {
    console.log("Running");
  }
}
```

### Never vs Void

- `void`: A function completes without returning a useful value.
- `never`: A function never completes normally.

```ts
function greet(): void {
  console.log("Hello");
}

function fail(): never {
  throw new Error("Something went wrong");
}
```

---

## Union Types

Union types allow a variable to hold one of multiple specified types.

We use the pipe operator (`|`) to define a union type.

### Example 1: String or Number

```ts
let userId: string | number;

userId = "USER101"; // Valid
userId = 101;       // Valid

// userId = true;   // Error
```

### Example 2: Multiple Types

```ts
let value: string | number | boolean;

value = "Hello";
value = 100;
value = true;
```

### Example 3: String Literal Union

We can also restrict a variable to specific values.

```ts
let role: "admin" | "user" | "editor";

role = "admin"; // Valid
role = "user";  // Valid

// role = "guest"; // Error
```

### Example 4: Union Type in a Function

```ts
function displayId(id: string | number): void {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}

displayId("USER101");
displayId(101);
```

### Real-World Example

```ts
type OrderStatus = "pending" | "shipped" | "delivered";

let status: OrderStatus = "pending";

status = "shipped";

// status = "cancelled"; // Error
```

---

## Quick Revision

| Type | Example | Purpose |
|------|---------|---------|
| String | `"Hello"` | Textual data |
| Number | `100` | Numeric data |
| Boolean | `true` | True or false |
| Undefined | `undefined` | Unassigned value |
| Null | `null` | Intentionally empty value |
| BigInt | `100n` | Large integers |
| Symbol | `Symbol()` | Unique identifiers |
| Array | `number[]` | Collection of values |
| Tuple | `[string, number]` | Position-based types |
| Enum | `enum Role { Admin, User }` | Named constants |
| Any | `any` | Disables type checking |
| Unknown | `unknown` | Requires type narrowing for specific operations |
| Never | `never` | Values that cannot occur |
| Union | `string \| number` | Multiple possible types |

---

## Key Takeaways

- Primitive types define basic values.
- Arrays store collections of values.
- Tuples define types based on their positions.
- Enums define named constants.
- Any disables type checking for a value.
- Unknown is safer than any.
- Never represents an impossible value or a function that never returns normally.
- Union types allow multiple possible types.

---

## Learning Goal

The goal of this repository is to strengthen my TypeScript fundamentals and apply type safety while building frontend, backend, and full-stack web development projects.
