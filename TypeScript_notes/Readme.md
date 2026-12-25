---

## Type Inference

Type inference means TypeScript automatically understands the type of a variable based on its assigned value, without us explicitly defining the type.

### Example 1: Primitive Types

```ts
let username = "John"; // Inferred as string
let age = 21;          // Inferred as number
let isActive = true;   // Inferred as boolean
```

TypeScript automatically determines the types of these variables.

```ts
username = "David"; // Valid
age = 25;           // Valid

// age = "Twenty"; // Error
```

### Example 2: Arrays

```ts
let numbers = [10, 20, 30]; // Inferred as number[]
let fruits = ["Apple", "Mango"]; // Inferred as string[]

// numbers.push("Hello"); // Error
```

### Example 3: Function Return Type

```ts
function add(a: number, b: number) {
  return a + b;
}

const result = add(10, 20); // Inferred as number
```

TypeScript automatically infers the return type as `number`.

---

## Type Annotation

Type annotation means manually defining the type of a variable, function parameter, or return value using the `:` syntax.

### Example 1: Primitive Types

```ts
let username: string = "John";
let age: number = 21;
let isActive: boolean = true;
```

Here, we explicitly define the type of each variable.

### Example 2: Arrays

```ts
let numbers: number[] = [10, 20, 30];
let fruits: string[] = ["Apple", "Mango"];
```

### Example 3: Function Parameters and Return Type

```ts
function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 20)); // 30
```

- `a: number` — Parameter type annotation.
- `b: number` — Parameter type annotation.
- `: number` — Return type annotation.

### Example 4: Declaring a Variable Without an Initial Value

```ts
let city: string;

city = "Chandigarh"; // Valid
// city = 100;       // Error
```

Type annotation is useful when we want to define a variable's type before assigning its value.

---

## Type Inference vs Type Annotation

| Type Inference | Type Annotation |
|----------------|-----------------|
| TypeScript automatically determines the type. | The developer explicitly defines the type. |
| Requires less code. | Makes the intended type explicit. |
| Useful when the initial value makes the type clear. | Useful when the type needs to be specified. |
| `let age = 21;` | `let age: number = 21;` |

### When to Use Which?

- Use **type inference** when TypeScript can easily determine the type from the value.
- Use **type annotation** for function parameters, variables declared without an initial value, or when you want a broader or more specific type than TypeScript would infer.

Both provide type checking. The difference is how the type is determined.