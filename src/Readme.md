
# Destructuring in JavaScript

Destructuring allows you to extract values from arrays or properties from objects into variables in a clean and readable way.

## Array Destructuring

### Basic Example

```javascript
const arr = [10, 20, 30];

const [a, b, c] = arr;

console.log(a); // 10
console.log(b); // 20
console.log(c); // 30
```

### Skip Elements

```javascript
const arr = [10, 20, 30, 40];

const [first, , third] = arr;

console.log(first); // 10
console.log(third); // 30
```

### Default Values

```javascript
const arr = [10];

const [a, b = 50] = arr;

console.log(a); // 10
console.log(b); // 50
```

## Object Destructuring

### Basic Example

```javascript
const user = {
  name: "Anubhav",
  age: 24,
  role: "Developer"
};

const { name, age } = user;

console.log(name); // Anubhav
console.log(age);  // 24
```

### Rename Variables

```javascript
const user = { name: "Anubhav" };

const { name: username } = user;

console.log(username); // Anubhav
```

### Default Values

```javascript
const user = { name: "Anubhav" };

const { name, city = "Delhi" } = user;

console.log(city); // Delhi
```

### Nested Object Destructuring

```javascript
const user = {
  name: "Anubhav",
  address: {
    city: "Patna",
    pincode: 800001
  }
};

const {
  address: { city }
} = user;

console.log(city); // Patna
```

# Spread Operator (...)

The spread operator expands elements of an array or object.

## Spread in Arrays

### Copy Array

```javascript
const arr1 = [1, 2, 3];
const arr2 = [...arr1];

console.log(arr2); // [1,2,3]
```

### Merge Arrays

```javascript
const a = [1, 2];
const b = [3, 4];

const result = [...a, ...b];

console.log(result); // [1,2,3,4]
```

### Add New Values

```javascript
const numbers = [2, 3, 4];

const updated = [1, ...numbers, 5];

console.log(updated);
```

## Spread in Objects

### Copy Object

```javascript
const user = { name: "Anubhav", age: 24 };

const copy = { ...user };

console.log(copy);
```

### Merge Objects

```javascript
const obj1 = { a: 1 };
const obj2 = { b: 2 };

const merged = { ...obj1, ...obj2 };

console.log(merged);
```

### Override Properties

```javascript
const user = { name: "Anubhav", age: 24 };

const updatedUser = { ...user, age: 25 };

console.log(updatedUser);
```

# Rest Operator (...)

The rest operator collects remaining values into an array or object.

## Rest in Arrays

```javascript
const [first, ...rest] = [10, 20, 30, 40];

console.log(first); // 10
console.log(rest);  // [20,30,40]
```

## Rest in Objects

```javascript
const user = {
  name: "Anubhav",
  age: 24,
  role: "Developer"
};

const { name, ...others } = user;

console.log(name);   // Anubhav
console.log(others); // { age: 24, role: "Developer" }
```

## Rest in Function Parameters

```javascript
function sum(...numbers) {
  return numbers.reduce((acc, val) => acc + val, 0);
}

console.log(sum(10, 20, 30)); // 60
```

# ES Modules in JavaScript

Modules allow you to split code into multiple files and reuse it using import and export.

## Why type="module" in HTML?

- Enables ES Module syntax
- Allows import and export
- Uses strict mode automatically
- Supports file-based modular code

## Using type="module" in HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>Modules</title>
</head>
<body>

  <script type="module" src="main.js"></script>

</body>
</html>
```

# Export in JavaScript

## Named Export

**file: math.js**

```javascript
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
```

**Import Named Exports**

```javascript
import { add, subtract } from "./math.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
```

## Default Export

**file: calculator.js**

```javascript
export default function multiply(a, b) {
  return a * b;
}
```

**Import Default Export**

```javascript
import multiply from "./calculator.js";

console.log(multiply(5, 4));
```

## Mixed Export (Named + Default)

**file: utils.js**

```javascript
export const PI = 3.14;

export default function area(radius) {
  return PI * radius * radius;
}
```

**Import Mixed**

```javascript
import area, { PI } from "./utils.js";

console.log(PI);
console.log(area(5));
```

## Import Everything (* as)

```javascript
import * as math from "./math.js";

console.log(math.add(2, 3));
console.log(math.subtract(5, 2));
```

# Important Rules & Notes

- Always use relative paths (./, ../)
- Modules run in strict mode
- Modules are deferred by default
- File extension (.js) is mandatory in browser
- Each module has its own scope

# Introduction to React

React is a JavaScript library used to build fast, interactive, and scalable user interfaces, especially Single Page Applications (SPAs). React applications update the UI without reloading the page.

**In simple words:**  
React helps us build modern websites where content changes dynamically without refreshing the browser.

## History of React

React was created by Jordan Walke, a software engineer at Facebook (Meta). It was first released in 2013. Today, React is maintained by Meta and a large open-source community.

# Steps to Create a Vite Project

## 1. Install Node.js

Install Node.js (LTS) on your system from the official Node.js website.  
(Windows / macOS – same process)

## 2. Run the Command (Create Vite Project)

```bash
npm create vite
```

## 3. Project Name

Project name: › my-project

Creates a folder with this name.

## 4. Select Framework

Options:

- Vanilla
- React
- Vue
- Svelte
- Solid
- Preact

Example:

Select a framework: › React

## 5. Select Variant (Language)

Options:

- JavaScript
- TypeScript
- JavaScript + SWC
- TypeScript + SWC

Recommended:

JavaScript + SWC

## 6. Move Into Project Folder

```bash
cd my-project
```

## 7. Install Dependencies

```bash
npm install
```

## 8. Start Development Server

```bash
npm run dev
```

## 9. Local Development URL

http://localhost:5173/


# Real DOM vs Virtual DOM

## Real DOM

The Real DOM is the actual browser Document Object Model.
Every UI element is a real node in memory.

### Characteristics

- Directly represents the UI on the browser
- Updating any element causes reflow and repaint
- Slower for frequent UI updates
- Manipulated using JavaScript (document.createElement, appendChild, etc.)

#### Example (Real DOM update)

```javascript
const div = document.getElementById("box");
div.innerText = "Hello";
```

Every update directly touches the browser DOM.

## Virtual DOM

The Virtual DOM is a lightweight JavaScript object representation of the Real DOM, maintained by React.

### Characteristics

- Exists in memory (not in the browser)
- Changes are first applied to Virtual DOM
- React compares old and new Virtual DOM (diffing)
- Only the minimum required changes are applied to the Real DOM
- Faster and more efficient

### How React Uses Virtual DOM

- State/props change
- New Virtual DOM is created
- React compares it with previous Virtual DOM
- React updates only the changed nodes in Real DOM

### Why Virtual DOM is Important

- Better performance
- Smooth UI updates
- Predictable UI behavior

| Feature          | Real DOM   | Virtual DOM |
| ---------------- | ---------- | ----------- |
| Update Speed     | Slow       | Fast        |
| DOM Manipulation | Direct     | Batched     |
| Memory Usage     | Higher     | Lower       |
| Used By          | Vanilla JS | React       |

# JSX (JavaScript XML) and Its Importance

## JSX

JSX is a syntax extension of JavaScript that allows writing HTML-like code inside JavaScript.

JSX is not HTML.
It is converted into JavaScript by Babel.

### JSX Example

```javascript
const element = <h1>Hello React</h1>;
```

## Component Naming Rules

- Component names must start with a Capital Letter
- Lowercase names are treated as HTML elements

### Correct

```javascript
function Header() {
  return <h1>Header</h1>;
}
```

A component is a reusable, independent UI block.

### Basic Functional Component

```javascript
function Button() {
  return <button>Click Me</button>;
}
```

## Keep Components Small

- Easier to read
- Easier to debug
- Easier to reuse



# Styling in React

## 1. Different Styling Approaches in React

React supports multiple ways to style UI components. The most commonly used approaches are:

- Inline Styles
- CSS Stylesheets
- CSS Modules
- Utility-First CSS (Tailwind CSS)
- Styled Components / CSS-in-JS (advanced, optional)

Each approach has different use cases depending on scalability, maintainability, and team workflow.

## 2. Importance of Component-Based Styling

React follows a component-based architecture, so styling should align with this philosophy.

Why component-based styling is important:

- Styles remain scoped to a component
- Avoids global CSS conflicts
- Improves code readability
- Makes components reusable
- Easier to maintain in large applications

Component-based styling ensures that UI logic and styles evolve together.

## CSS Modules

### What are CSS Modules?

CSS files where class names are locally scoped to the component.

File naming convention:

- `ComponentName.module.css`

### Example CSS (Button.module.css)

```css
.btn {
  background-color: blue;
  color: white;
  padding: 10px 20px;
}
```

### Example React Component

```jsx
import styles from "./Button.module.css";

function Button() {
  return <button className={styles.btn}>Click Me</button>;
}
```

### Benefits:

- No class name collision
- Clean and maintainable
- Works well with large projects

## 5. Tailwind CSS with React (Vite)

### What is Tailwind CSS?

A utility-first CSS framework that provides small, reusable classes for styling.

### Setup (One-Line Instruction as Requested):

Go to the Tailwind CSS website, click Get Started, then go to the Using Vite section and follow the steps provided to set up Tailwind CSS with React.

## 6. Basic Tailwind CSS Utilities

### Height & Width

```html
<div class="h-24 w-24 bg-orange-500"></div>
```

### Flexbox

```html
<div class="flex"></div>
```

### Center Items (Both Axis)

```html
<div class="flex items-center justify-center"></div>
```

### Space Between Items

```html
<div class="flex justify-between"></div>
```

### Background Color

```html
<div class="bg-blue-500"></div>
```

### Background Opacity

```html
<div class="bg-black bg-opacity-50"></div>
```

## 7. Custom CSS Values in Tailwind ([] syntax)

Tailwind allows custom values using square brackets.

### Examples:

```html
<div class="h-[120px] w-[300px]"></div>

<div class="bg-[#1e293b]"></div>

<div class="text-[18px]"></div>
```

### Why it's useful:

- No need to write custom CSS files
- Keeps everything inside JSX
- Fast UI experimentation

## 8. Why Tailwind Works Well with React

- Perfect for component-based styling
- No context switching between CSS and JSX
- Faster development
- Consistent design system
- Eliminates unused CSS

## Summary

- Inline Styles → Quick, dynamic, but limited
- CSS Modules → Scoped, maintainable, production-ready
- Tailwind CSS → Utility-first, fast, scalable, modern

Component-based styling is essential for clean React architecture, and Tailwind CSS is a great choice for modern React applications.


# React Props: Passing Data to Components

Props are read-only inputs passed from parent to child.

```javascript
function Card(props) {
  return <h2>{props.title}</h2>;
}

<Card title="React Notes" />
```

Props are:

- Immutable
- Passed top-down
- Used for configuration

## Rendering Array Data using map

```javascript
const users = ["A", "B", "C"];

users.map(user => <li key={user}>{user}</li>);
```

## Eliminating Array Data using filter

```javascript
const filteredUsers = users.filter(user => user !== "B");

filteredUsers.map(user => <li key={user}>{user}</li>);
```

### Concept

- `filter()` removes data
- `map()` transforms data
- Both are immutable operations

## Reusing Components, Lists & Keys

### Reusing Components

```jsx
<Card title="HTML" />
<Card title="CSS" />
<Card title="React" />
```

### Lists & Keys

```jsx
items.map(item => (
  <Card key={item.id} title={item.name} />
));
```

### Why Keys Matter

- Helps React track changes efficiently
- Prevents unnecessary re-renders
- Keys must be unique & stable

## Passing Inline Styles as Props (Most Common)

### Parent Component

```javascript
function App() {
  const boxStyle = {
    width: "150px",
    height: "150px",
    backgroundColor: "orange",
    borderRadius: "8px"
  };

  return <Box style={boxStyle} />;
}
```

### Child Component

```javascript
function Box({ style }) {
  return <div style={style}></div>;
}
```

### Key Points

- Style object must be camelCased
- Passed as a normal prop
- Applied using `style={propName}`

## 3. Passing Partial Styles & Merging in Child

### Parent

```jsx
function App() {
  return (
    <Card
      bgColor="black"
      textColor="white"
    />
  );
}
```

### Child

```javascript
function Card({ bgColor, textColor }) {
  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        padding: "20px"
      }}
    >
      Styled via Props
    </div>
  );
}
```


## Conditional Rendering in React ##

**Conditional Rendering** means **showing different UI based on a condition** (state, props, user action, API response, etc.).

In simple words:

*React decides what to render depending on a condition.*

React uses **JavaScript conditions**, not special syntax.

Example:-

## Step 1: Users Data (Array of Objects)

```jsx
const users = [
  {
name:"Rahul",
email:"rahul@gmail.com",
gender:"male",
color:"blue"
  },
  {
name:"Amit",
email:"amit@gmail.com",
gender:"male",
color:"green"
  },
  {
name:"Priya",
email:"priya@gmail.com",
gender:"female",
color:"pink"
  },
  {
name:"Neha",
email:"neha@gmail.com",
gender:"female",
color:"purple"
  }
];

```

---

## Step 2: Mens Changing Room Component

```jsx
functionMensChangingRoom() {
return<h2>Mens Changing Room</h2>;
}

```

---

## Step 3: Womens Changing Room Component

```jsx
functionWomensChangingRoom() {
return<h2>Womens Changing Room</h2>;
}

```

---

## Step 4: Conditional Rendering Using Ternary Operator

```jsx
functionApp() {
return (
<div>
      {
        users[0].gender === "male"
          ?<MensChangingRoom />
          :<WomensChangingRoom />
      }
</div>
  );
}

exportdefaultApp;

```

# Events in React (JSX Events)

In **React**, events are **props** that you pass to JSX elements.

You are basically saying:

> “Jab ye event ho, to ye function chala do.”
> 

React uses **Synthetic Events**, which work the same across all browsers.

## Basic Rule in React Events

- Event names are written in **camelCase**
- You pass a **function reference**, not function call

### Wrong way

```jsx
<button onClick={handleClick()}>

```

### Correct way

```jsx
<button onClick={handleClick}>

```

---

## 1. `onClick` Event

### Example:

```jsx
functionApp() {
functionhandleClick() {
console.log("clicked");
  }

return<buttononClick={handleClick}>Click Me</button>;
}

```

---

## 2. `onSubmit` Event (Form)

### Example:

```jsx
functionApp() {
functionhandleSubmit(e) {
    e.preventDefault();
console.log("submitted");
  }

return (
<formonSubmit={handleSubmit}>
<buttontype="submit">Submit</button>
</form>
  );
}

```

---

## 3. `onChange` Event

### Example:

```jsx
functionApp() {
functionhandleChange() {
console.log("value changed");
  }

return<inputonChange={handleChange} />;
}

```

---

## 4. `onInput` Event

```jsx
<input onInput={() =>console.log("typing")} />

```

- Har key press par trigger hota hai

---

## 5. `onMouseEnter`

```jsx
<div onMouseEnter={() =>console.log("mouse entered")}>
HoverMe
</div>

```

---

## 6. `onMouseLeave`

```jsx
<div onMouseLeave={() =>console.log("mouse left")}>
LeaveMe
</div>

```

---

## 7. `onFocus`

```jsx
<input onFocus={() =>console.log("focused")} />

```

---

## 8. `onBlur`

```jsx
<input onBlur={() =>console.log("blurred")} />

```

---

## 9. `onKeyDown`

```jsx
<input onKeyDown={() =>console.log("key pressed")} />

```

---

## 10. `onDoubleClick`

```jsx
<button onDoubleClick={() =>console.log("double clicked")}>
DoubleClick
</button>

```

---

## 11. `onScroll`

```jsx
<div
  style={{height:"100px",overflow:"scroll" }}
  onScroll={() =>console.log("scrolling")}
>
ScrollContent
</div>

```

---

## 12. Passing Arrow Function Directly

```jsx
<button onClick={() =>console.log("clicked")}>
Click
</button>

```


`useState` in React

`useState` is a **React Hook** that allows **functional components** to store and manage **state**.

In simple terms:

> useState lets a component remember values and update the UI when those values change.
> 

Examples of data that need state:

- Counter values
- Form inputs
- Toggle (show/hide)
- Logged-in user status
- Theme (dark/light)
- API response data

If data **never changes**, state is **not required**.

## Syntax of `useState`

```jsx
const [state, setState] =useState(initialValue);

```

### Breakdown:

- `state` → current value
- `setState` → function to update the value
- `initialValue` → value used on the **first render**

Example:

```jsx
const [count, setCount] =useState(0);

```

Here:

- `count` starts with `0`
- `setCount` is used to update `count`

## Basic Example – Counter

```jsx
import { useState }from"react";

functionCounter() {
const [count, setCount] =useState(0);

return (
<div>
<h2>Count: {count}</h2>
<buttononClick={() => setCount(count + 1)}>
        Increment
</button>
</div>
  );
}

exportdefaultCounter;

```

### Explanation:

- Initial render → `count = 0`
- Button click → `setCount(count + 1)`
- State updates
- Component re-renders
- New value is shown in UI


# Two-Way Binding in React

**Two-way binding** means:

- The **UI (input field)** updates the **state**
- The **state** updates the **UI**

In simple terms, **data flows in both directions**:

- User types → state changes
- State changes → UI updates automatically

React follows **one-way (unidirectional) data flow**, but

we can **manually implement two-way binding** using:

- `useState`
- `value` attribute
- `onChange` event

This manual approach is called **Controlled Components**.

```jsx
import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [email, setEmail] = useState('')

  const [allUsers, setAllUsers] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    setAllUsers([...allUsers, { title, email }])

    setTitle('')
    setEmail('')

  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input
          type="text"
          placeholder='Enter name'
          value={title}
          required
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <input
          type="text"
          placeholder='Enter email'
          value={email}
          required
          onChange={(e) => {
            setEmail(e.target.value)
          }}
        />

        <button>Submit</button>
      </form>

      {allUsers.map(function (elem, idx) {
        return <div key={idx}>
          <h4>{elem.title}</h4>
          <p>{elem.email}</p>
        </div>
      })}
    </div>

  )
}

export default App
```

Below is a **clear, step-by-step explanation** of the example

---

## 1. Importing `useState`

```jsx
import { useState } from 'react'
```

- `useState` is a React Hook
- It allows this component to **store and update data**
- Whenever state changes, the component **re-renders**

---

## 2. Component Definition

```jsx
const App = () => {

```

- `App` is a **functional component**
- Everything inside it runs again when state changes

---

## 3. State Variables (Core of Two-Way Binding)

```jsx
const [title, setTitle] = useState('')
const [email, setEmail] = useState('')
```

- `title` → stores **name input value**
- `email` → stores **email input value**
- Initial value is empty string (`''`)
- These states are **bound to input fields**

This is where **two-way binding starts**.

---

### Users List State

```jsx
const [allUsers, setAllUsers] = useState([])
```

- Stores **all submitted users**
- Initial value is an empty array
- Each user will be an object: `{ title, email }`

---

## 4. Form Submit Handler

```jsx
const submitHandler = (e) => {
  e.preventDefault()
```

- `e.preventDefault()` stops page refresh
- React handles the form submission internally

---

### Adding User Data

```jsx
setAllUsers([...allUsers, { title, email }])
```

- Creates a **new array**
- Copies old users using spread operator `...allUsers`
- Adds a new user object
- State update triggers **re-render**

React rule: **never mutate state directly**

---

### Clearing Inputs After Submit

```jsx
setTitle('')
setEmail('')
```

- Resets input fields
- Because inputs are controlled, UI also clears
- This shows **state → UI binding**

---

## 5. Form JSX

```jsx
<form onSubmit={(e) => {
  submitHandler(e)
}}>
```

- When form is submitted, `submitHandler` runs
- Submit works via button or Enter key

---

## 6. First Input (Name)

```jsx
<input
  type="text"
  placeholder='Enter name'
  value={title}
  required
  onChange={(e) => {
    setTitle(e.target.value)
  }}
/>
```

### What is happening here?

- `value={title}`
    
    Input value comes from state (**state → UI**)
    
- `onChange`
    
    Every keystroke updates state (**UI → state**)
    

This is **two-way binding using controlled components**.

---

## 7. Second Input (Email)

```jsx
<input
  type="text"
  placeholder='Enter email'
  value={email}
  required
  onChange={(e) => {
    setEmail(e.target.value)
  }}
/>
```

- Works exactly like the first input
- Separate state for clean control
- Keeps email input synchronized with state

---

## 8. Submit Button

```jsx
<button>Submit</button>
```

- Triggers form submission
- Calls `onSubmit` of the form

---

## 9. Rendering Submitted Users

```jsx
{allUsers.map(function (elem, idx) {
  return <div key={idx}>
    <h4>{elem.title}</h4>
    <p>{elem.email}</p>
  </div>
})}
```

### Explanation:

- `map()` loops over `allUsers`
- `elem` = single user object
- `idx` = index (used as key here)
- Displays each user's:
    - name (`elem.title`)
    - email (`elem.email`)

Every time `allUsers` updates → UI updates automatically.


# Local Storage (Web Storage API)

**Local Storage** is a browser-based storage mechanism that allows web applications to store data **permanently** in the user's browser.

- Data is stored as **key-value pairs**
- Data **does not expire automatically**
- Data remains even after:
  - Browser refresh
  - Browser close
  - System restart

Local Storage is part of the **Web Storage API**.

| Feature       | Description          |
|---------------|----------------------|
| Storage Type  | Key-Value pairs      |
| Data Type     | **Only strings**     |
| Capacity      | ~5-10 MB             |
| Scope         | Per domain           |
| Expiry        | Never (until manually cleared) |

## Basic Local Storage Methods

### 1. `setItem()` → Store data

```javascript
localStorage.setItem("name", "Anubhav");
```

- `"name"` → key
- `"Anubhav"` → value (string)

---

### 2. `getItem()` → Retrieve data

```javascript
const name = localStorage.getItem("name");
console.log(name);
```

Returns the value of the key or `null` if not found.

---

### 3. `removeItem()` → Remove a specific key

```javascript
localStorage.removeItem("name");
```

---

### 4. `clear()` → Remove all data

```javascript
localStorage.clear();
```

---

## Storing Objects in Local Storage

### Problem:

Local Storage **cannot store objects directly**.

If you try:

```javascript
localStorage.setItem("user", {name: "Anubhav", age: 24});
```

This will store:

```
[object Object]
```

### Solution: `JSON.stringify()`

### Step 1: Convert object to string

```javascript
const user = {
  name: "Anubhav",
  age: 24,
  role: "Developer"
};

localStorage.setItem("user", JSON.stringify(user));
```

---

### Getting Object Back from Local Storage

### Step 2: Convert string back to object

```javascript
const storedUser = JSON.parse(localStorage.getItem("user"));
console.log(storedUser.name);
```

- `JSON.parse()` converts JSON string → JavaScript object

---

## Storing Arrays in Local Storage

### Example Array

```javascript
const skills = ["HTML", "CSS", "JavaScript", "React"];
```

### Store Array

```javascript
localStorage.setItem("skills", JSON.stringify(skills));
```

---

### Retrieve Array

```javascript
const storedSkills = JSON.parse(localStorage.getItem("skills"));
console.log(storedSkills[2]); // JavaScript
```

---

## Summary: Object & Array Storage Flow

```
JS Object/Array
      ↓
JSON.stringify()
      ↓
Local Storage (String)
      ↓
JSON.parse()
      ↓
JS Object/Array
```

## Comparison: Local Storage vs Session Storage vs Cookies

- **Local Storage:** A browser storage that permanently saves key-value data on the client side, used to store user preferences and cached data.
- **Session Storage:** A browser storage that saves data only for the active tab session, used for temporary data like form states or step-wise workflows.
- **Cookies:** Small pieces of data stored in the browser and sent with every server request, used mainly for authentication, tracking, and server-side state management.

| Feature          | Local Storage          | Session Storage        | Cookies                  |
|------------------|------------------------|------------------------|--------------------------|
| Data Lifetime    | Permanent until manually cleared | Exists until browser tab is closed | Expires based on set time |
| Storage Capacity | ~5-10 MB               | ~5 MB                  | ~4 KB                    |
| Data Scope       | Per domain             | Per tab (same origin)  | Sent with every HTTP request |
| Data Type        | Strings only           | Strings only           | Strings only             |
| Server Access    | Not sent to server     | Not sent to server     | Automatically sent to server |
| Performance Impact | Fast (client-side only) | Fast (client-side only) | Slower due to request overhead |
| Typical Use Case | Theme, preferences, cached data | Temporary form/session data | Authentication, tracking |


**One-line summary:**

- **Local Storage:** Best for long-term client-side data.
- **Session Storage:** Best for short-lived, tab-specific data.
- **Cookies:** Best when data must be shared with the server.

## React Fragments

A **Fragment** allows you to group multiple JSX elements **without adding extra nodes to the DOM**.

In React, a component must return **a single parent element**.

Fragments solve this limitation cleanly.

### Syntax (`<> </>`)

```javascript
return (
  <>
    <h1>Hello</h1>
    <p>Welcome</p>
  </>
);
```

This is the **most commonly used** approach.

## Advantages of Fragments

- No extra DOM elements
- Cleaner HTML structure
- Better performance
- Helps with table layouts (`<tr>`, `<td>`)
- Improves semantic correctness

---

## When to Use Fragments?

Use fragments when:

- You need multiple elements returned
- You want clean DOM
- You are rendering lists
- You want semantic HTML without wrapper divs


1. CSR – Client Side Rendering

**Client Side Rendering (CSR)** is a rendering approach where the **browser (client)** is responsible for rendering the UI.

The server sends a **minimal HTML file** along with JavaScript.

After the JavaScript loads, React builds the UI inside the browser.

### How CSR Works (Step-by-Step)

1. User requests a page.
2. Server returns:
    - An almost empty `index.html`
    - JavaScript bundle (React code)
3. Browser downloads JavaScript.
4. React executes in the browser.
5. API calls are made from the browser.
6. UI is rendered dynamically.

### Advantages of CSR

- Excellent for **highly interactive apps**
- Smooth client-side navigation
- Lower server load
- Ideal for dashboards, admin panels, SPAs

### Disadvantages of CSR

- Poor SEO by default
- Slower first paint
- Requires JavaScript to be enabled
- Blank screen until JS loads

### Example Use Cases

- Admin dashboards
- Social media apps
- Web applications requiring heavy interactivity

---

## 2. SSR – Server Side Rendering

**Server Side Rendering (SSR)** means the **server generates the complete HTML** for each request and sends it to the browser.

The browser immediately displays content without waiting for JavaScript execution.

### How SSR Works (Step-by-Step)

1. User requests a page.
2. Server:
    - Fetches required data
    - Renders React components on the server
3. Server sends **fully rendered HTML**
4. Browser displays content instantly
5. JavaScript hydrates the page for interactivity

### Advantages of SSR

- Excellent SEO
- Faster first contentful paint
- Better performance on slow devices
- Suitable for content-heavy websites

### Disadvantages of SSR

- Higher server load
- More complex architecture
- Slightly slower page transitions
- Requires Node.js support

### Example Use Cases

- Blogs
- E-commerce websites
- Marketing websites
- News platforms

3. CSR vs SSR (Quick Comparison)

| Feature            | CSR      | SSR              |
| ------------------ | -------- | ---------------- |
| Rendering Location | Browser  | Server           |
| Initial Load       | Slower   | Faster           |
| SEO                | Poor     | Excellent        |
| Server Load        | Low      | High             |
| Interactivity      | High     | Moderate         |
| Best For           | Web apps | Content websites |


4. Axios – HTTP Client Library

**Axios** is a **promise-based HTTP client** used to make API requests from:

- Browser
- Node.js

It simplifies API communication compared to native `fetch`.

### Why We Use Axios

- Automatic JSON parsing
- Cleaner syntax
- Built-in error handling
- Supports request/response interceptors
- Supports cancellation and timeouts

### Axios vs Fetch

- Fetch requires manual JSON conversion
- Axios returns parsed data directly
- Axios throws errors for HTTP status codes
- Fetch requires extra configuration for errors

---

## 5. Axios with React

### Where Axios is Used in React

- Inside lifecycle logic
- Inside hooks (`useEffect`)
- On user actions (button click, form submit)

---

## 6. Axios GET Request in React

```jsx
import axiosfrom"axios";
import { useEffect, useState }from"react";

constApp = () => {
const [users, setUsers] =useState([]);

useEffect(() => {
    axios.get("https://api.example.com/users")
      .then((response) => {
setUsers(response.data);
      })
      .catch((error) => {
console.error(error);
      });
  }, []);

return (
<div>
      {users.map((user) => (
<pkey={user.id}>{user.name}</p>
      ))}
</div>
  );
};

exportdefaultApp;

```

### Explanation

- `axios.get()` sends GET request
- `response.data` contains server data
- `useEffect` prevents infinite calls
- `useState` triggers re-render

## 7. Axios Error Handling

```jsx
axios.get("/api/data")
  .then(res =>console.log(res.data))
  .catch(err => {
if (err.response) {
console.log("Server Error:", err.response.status);
    }else {
console.log("Network Error");
    }
  });

```

### Types of Errors

- Network errors
- Server errors (4xx, 5xx)
- Timeout errors


## `useEffect` in **React**

`useEffect` is a React Hook used to perform **side effects** in functional components, such as:

- API calls
- DOM updates
- Timers
- Event listeners

It replaces lifecycle methods like `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.

---

## Basic Syntax

```jsx
useEffect(() => {
// side effect code
}, [dependencies]);

```

- Callback → effect logic
- Dependency array → controls **when** the effect runs

---

### 1️⃣ No Dependency Array

```jsx
useEffect(() => {
console.log("Runs on every render");
});

```

- Runs after **every render**
- Rarely used (can hurt performance)

---

### 2️⃣ Empty Dependency Array `[]`

```jsx
useEffect(() => {
console.log("Runs once");
}, []);

```

**Meaning:**

Runs **only once**, after the first render.

**Equivalent to:** `componentDidMount`

**Common Uses:**

- Initial API call
- Setup logic
- Timers / event listeners

**Example:**

```jsx
useEffect(() => {
fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data =>setUsers(data));
}, []);

```

---

### 3️⃣ With Dependencies `[value]`

```jsx
useEffect(() => {
console.log("Count changed");
}, [count]);

```

- Runs on first render
- Re-runs **only when `count` changes**

---

## Cleanup Function

```jsx
useEffect(() => {
const id =setInterval(() => {
console.log("Running...");
  },1000);

return() =>clearInterval(id);
}, []);

```

- Cleanup runs on unmount
- Prevents memory leaks

---

## Important Rules

- Include **all state and props** used inside `useEffect` in dependencies
- `[]` means “run once intentionally”
- Avoid unnecessary dependencies to prevent infinite loops


# React Router DOM – Complete Notes

## 1. What is React Router DOM?

**React Router DOM** is a library used in React to handle **client-side routing**.

In simple terms:

- It allows you to create **multiple pages (routes)** in a **single-page application**
- Page reload does **not** happen
- Only the required component is rendered

---

## 2. Installation

```bash
npm install react-router-dom

```

---

## 3. Core Components Used in Routing

| Component | Purpose |
| --- | --- |
| `BrowserRouter` | Wraps the app and enables routing |
| `Routes` | Container for all routes |
| `Route` | Defines a path and its component |
| `Link` | Used for navigation (no page reload) |
| `useParams` | Reads dynamic values from URL |
| `Outlet` | Used in nested routing |

---

## 4. Setting Up Routing (Basic Structure)

### index.js / main.jsx

```jsx
importReactfrom"react";
importReactDOMfrom"react-dom/client";
importAppfrom"./App";
import {BrowserRouter }from"react-router-dom";

const root =ReactDOM.createRoot(document.getElementById("root"));

root.render(
<BrowserRouter>
<App />
</BrowserRouter>
);

```

### Why BrowserRouter?

- It enables **HTML5 history API**
- Without it, routing will not work

---

## 5. Routes and Route

### App.jsx

```jsx
import {Routes,Route }from"react-router-dom";
importHomefrom"./Home";
importAboutfrom"./About";
importContactfrom"./Contact";

constApp = () => {
return (
<Routes>
<Routepath="/"element={<Home />} />
<Routepath="/about"element={<About />} />
<Routepath="/contact"element={<Contact />} />
</Routes>
  );
};

exportdefaultApp;

```

### Explanation

- `Routes` → wrapper for all routes
- `Route`:
    - `path` → URL
    - `element` → component to render

---

## 6. Navigation Using Link

```jsx
import {Link }from"react-router-dom";

constNavbar = () => {
return (
<>
<Linkto="/">Home</Link>
<Linkto="/about">About</Link>
<Linkto="/contact">Contact</Link>
</>
  );
};

exportdefaultNavbar;

```

### Why not `<a>` tag?

- `<a>` reloads the page
- `<Link>` changes route **without reload**

---

## 7. Dynamic Routing & useParams

### What is useParams?

`useParams()` is a hook that allows you to **read dynamic values from the URL**.

Example URL:

```
/user/101

```

Here, `101` is dynamic.

---

### Route Setup

```jsx
<Route path="/user/:id" element={<User />} />

```

`:id` → dynamic parameter

---

### User.jsx

```jsx
import { useParams }from"react-router-dom";

constUser = () => {
const params =useParams();

return (
<div>
<h2>User ID: {params.id}</h2>
</div>
  );
};

exportdefaultUser;

```

### Explanation

- `useParams()` returns an object
- `{ id: "101" }`
- Always returned as **string**

---

## 8. Multiple Params Example

### Route

```jsx
<Route path="/product/:category/:id" element={<Product />} />

```

### Component

```jsx
import { useParams }from"react-router-dom";

constProduct = () => {
const { category, id } =useParams();

return (
<h2>
      Category: {category} | Product ID: {id}
</h2>
  );
};

exportdefaultProduct;

```

---

## 9. Nested Routing (Very Important)

### What is Nested Routing?

Nested routing means:

- A route **inside another route**
- Used for **dashboards, profiles, settings pages**

Example:

```
/dashboard
/dashboard/profile
/dashboard/settings

```

---

## 10. Nested Routing Setup

### App.jsx

```jsx
import {Routes,Route }from"react-router-dom";
importDashboardfrom"./Dashboard";
importProfilefrom"./Profile";
importSettingsfrom"./Settings";

constApp = () => {
return (
<Routes>
<Routepath="/dashboard"element={<Dashboard />}>
<Routepath="profile"element={<Profile />} />
<Routepath="settings"element={<Settings />} />
</Route>
</Routes>
  );
};

exportdefaultApp;

```

---

## 11. Outlet (Required for Nested Routing)

### Dashboard.jsx

```jsx
import {Outlet,Link }from"react-router-dom";

constDashboard = () => {
return (
<div>
<h2>Dashboard</h2>

<Linkto="profile">Profile</Link>
<Linkto="settings">Settings</Link>

<Outlet />
</div>
  );
};

exportdefaultDashboard;

```

### Explanation

- `<Outlet />` is the place where **child routes render**
- Without Outlet, nested routes will not show

## Universal Route (404 / Not Found Route) – React Router DOM

### What is a Universal Route?

A **Universal Route** (also called a **404 Route** or **Not Found Route**) is used to handle **all undefined URLs** in a React application.

In simple terms:

If a user enters a URL that **does not match any defined route**, the **universal route** is rendered.

Example:

```
/about      → valid
/contact   → valid
/abc123    → invalid → Universal Route

```

## Basic Universal Route Setup

### App.jsx

```jsx
import {Routes,Route }from"react-router-dom";
importHomefrom"./Home";
importAboutfrom"./About";
importNotFoundfrom"./NotFound";

constApp = () => {
return (
<Routes>
<Routepath="/"element={<Home />} />
<Routepath="/about"element={<About />} />

      {/* Universal Route */}
<Routepath="*"element={<NotFound />} />
</Routes>
  );
};

exportdefaultApp;

```

---

## NotFound Component

### NotFound.jsx

```jsx
import {Link }from"react-router-dom";

constNotFound = () => {
return (
<div>
<h1>404 - Page Not Found</h1>
<p>The page you are looking for does not exist.</p>

<Linkto="/">Go Back to Home</Link>
</div>
  );
};

exportdefaultNotFound;

```


## . `useNavigate()`

**What:** Hook used to **navigate programmatically** (via JavaScript, not clicks).

**Why:** Redirect after login, submit, logout, or any condition.

```jsx
import { useNavigate }from"react-router-dom";

functionLogin() {
const navigate =useNavigate();

functionhandleLogin() {
// login logic
navigate("/dashboard");// redirect
  }

return<buttononClick={handleLogin}>Login</button>;
}

```

**Key Points**

- Replaces `useHistory` (older versions)
- Used **inside components only**
- `navigate(-1)` → go back

---

## 2. `Outlet`

**What:** Placeholder to render **child (nested) routes**.

**Why:** Needed when using **nested routing**.

```jsx
import {Outlet }from"react-router-dom";

functionLayout() {
return (
<>
<h1>Navbar</h1>
<Outlet />
</>
  );
}

```

```jsx
{
path:"/",
element:<Layout />,
children: [
    {path:"home",element:<Home /> },
    {path:"about",element:<About /> }
  ]
}

```

**Key Points**

- Parent component must contain `<Outlet />`
- Child routes render **inside Outlet**

---

## 3. `createBrowserRouter`

**What:** Modern way to define routes (v6.4+).

**Why:** Cleaner, object-based routing with nesting.

```jsx
import { createBrowserRouter,RouterProvider }from"react-router-dom";

const router =createBrowserRouter([
  {
path:"/",
element:<Layout />,
children: [
      {path:"home",element:<Home /> },
      {path:"about",element:<About /> }
    ]
  }
]);

functionApp() {
return<RouterProviderrouter={router} />;
}

```

**Key Points**

- Replaces `<BrowserRouter>` + `<Routes>`
- Supports nested routes naturally
- Used with `<RouterProvider />`

---

## 4. `NavLink`

**What:** Special version of `Link` that knows **active route state**.

**Why:** To apply styles to the active link.

```jsx
import {NavLink }from"react-router-dom";

functionNavbar() {
return (
<NavLink
to="/home"
className={({isActive }) => (isActive ? "active" : "")}
    >
      Home
</NavLink>
  );
}

```

**Key Points**

- `isActive` helps style active links
- Best for navbars
- Use instead of `Link` when active styling is needed


## Context API in React

The **Context API** is a built-in React mechanism used to **share data globally** across components **without passing props manually at every level**.

### Problem it solves: *Prop Drilling*

Prop drilling happens when data is passed:

```
App → ComponentA → ComponentB → ComponentC

```

Even though only `ComponentC` needs the data.

Context API allows:

```
App (Provider) → ComponentC (Consumer)

```

---

## 2. When should you use Context API?

Use Context API when:

- Data is **global** in nature
- Same data is needed in **many components**

### Common use cases

- User authentication (logged-in user)
- Theme (dark / light)
- Language (i18n)
- Cart data (small apps)
- App-level settings

Avoid Context for **frequently changing data** (performance reasons).

---

## 3. Core Parts of Context API

Context API has **3 main parts**:

1. `createContext()`
2. `Context.Provider`
3. `useContext()`

---

## 4. Step-by-Step Implementation

### Step 1: Create Context

```jsx
// UserContext.js
import { createContext } from 'react';

const UserContext = createContext();

export default UserContext;
```

### Explanation

- `createContext()` creates a **context object**
- This context will hold shared/global data

---

### Step 2: Provide Context (Provider)

```jsx
// App.jsx
import UserContext from './UserContext';
import Dashboard from './Dashboard';

function App() {
  const user = 'Anubhav';

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

export default App;
```

### Explanation

- `Provider` makes the data available to **all child components**
- `value` is the data you want to share
- Any component inside `<Provider>` can access this value

---

### Step 3: Consume Context (useContext)

```jsx
// Dashboard.jsx
import { useContext } from 'react';
import UserContext from './UserContext';

function Dashboard() {
  const user = useContext(UserContext);

  return <h1>Welcome, {user}</h1>;
}

export default Dashboard;
```

### Explanation

- `useContext(UserContext)` reads the value from the nearest Provider
- No props required
- Cleaner and more readable than prop drilling

---

## 5. Context with Object Data

### Provider

```jsx
<UserContext.Provider value={{ name: 'Anubhav', role: 'Admin' }}>
  <Dashboard />
</UserContext.Provider>
```

### Consumer

```jsx
const { name, role } = useContext(UserContext);

console.log(name); // Anubhav
console.log(role); // Admin
```

### Explanation

- Context can store **objects, arrays, functions, states**
- Destructuring is commonly used

---

## 6. Context with State (Dynamic Data)

```jsx
// App.jsx
import { useState } from 'react';
import UserContext from './UserContext';
import Profile from './Profile';

function App() {
  const [user, setUser] = useState('Guest');

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Profile />
    </UserContext.Provider>
  );
}
```

```jsx
// Profile.jsx
import { useContext } from 'react';
import UserContext from './UserContext';

function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <>
      <h2>{user}</h2>
      <button onClick={() => setUser('Anubhav')}>
        Login
      </button>
    </>
  );
}
```

### Explanation

- Context can share **state + updater function**
- Very common for authentication logic

---

## 7. Creating a Custom Context Provider (Best Practice)

```jsx
// UserContext.js
import { createContext, useState } from 'react';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState('Guest');

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
```

```jsx
// App.jsx
import { UserProvider } from './UserContext';
import Profile from './Profile';

function App() {
  return (
    <UserProvider>
      <Profile />
    </UserProvider>
  );
}
```

### Explanation

- Keeps context logic **clean and reusable**
- Industry-preferred structure

---

## 8. Multiple Contexts Example

```jsx
<ThemeContext.Provider value="dark">
  <UserContext.Provider value="Anubhav">
    <Dashboard />
  </UserContext.Provider>
</ThemeContext.Provider>
```

### Explanation

- React allows **multiple contexts**
- Each context manages its own concern

---

## 9. Context API vs Props

| Props | Context |
| --- | --- |
| Passed manually | Passed globally |
| Best for parent-child | Best for global data |
| Simple | Powerful |
| No performance issue | Overuse can cause re-renders |


## Context API in React

The **Context API** is a built-in React mechanism used to **share data globally** across components **without passing props manually at every level**.

### Problem it solves: *Prop Drilling*

Prop drilling happens when data is passed:

```
App → ComponentA → ComponentB → ComponentC

```

Even though only `ComponentC` needs the data.

Context API allows:

```
App (Provider) → ComponentC (Consumer)

```

---

## 2. When should you use Context API?

Use Context API when:

- Data is **global** in nature
- Same data is needed in **many components**

### Common use cases

- User authentication (logged-in user)
- Theme (dark / light)
- Language (i18n)
- Cart data (small apps)
- App-level settings

Avoid Context for **frequently changing data** (performance reasons).

---

## 3. Core Parts of Context API

Context API has **3 main parts**:

1. `createContext()`
2. `Context.Provider`
3. `useContext()`

---

## 4. Step-by-Step Implementation

### Step 1: Create Context

```jsx
// UserContext.js
import { createContext } from 'react';

const UserContext = createContext();

export default UserContext;
```

### Explanation

- `createContext()` creates a **context object**
- This context will hold shared/global data

---

### Step 2: Provide Context (Provider)

```jsx
// App.jsx
import UserContext from './UserContext';
import Dashboard from './Dashboard';

function App() {
  const user = 'Anubhav';

  return (
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

export default App;
```

### Explanation

- `Provider` makes the data available to **all child components**
- `value` is the data you want to share
- Any component inside `<Provider>` can access this value

---

### Step 3: Consume Context (useContext)

```jsx
// Dashboard.jsx
import { useContext } from 'react';
import UserContext from './UserContext';

function Dashboard() {
  const user = useContext(UserContext);

  return <h1>Welcome, {user}</h1>;
}

export default Dashboard;
```

### Explanation

- `useContext(UserContext)` reads the value from the nearest Provider
- No props required
- Cleaner and more readable than prop drilling

---

## 5. Context with Object Data

### Provider

```jsx
<UserContext.Provider value={{ name: 'Anubhav', role: 'Admin' }}>
  <Dashboard />
</UserContext.Provider>
```

### Consumer

```jsx
const { name, role } = useContext(UserContext);

console.log(name); // Anubhav
console.log(role); // Admin
```

### Explanation

- Context can store **objects, arrays, functions, states**
- Destructuring is commonly used

---

## 6. Context with State (Dynamic Data)

```jsx
// App.jsx
import { useState } from 'react';
import UserContext from './UserContext';
import Profile from './Profile';

function App() {
  const [user, setUser] = useState('Guest');

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Profile />
    </UserContext.Provider>
  );
}
```

```jsx
// Profile.jsx
import { useContext } from 'react';
import UserContext from './UserContext';

function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <>
      <h2>{user}</h2>
      <button onClick={() => setUser('Anubhav')}>
        Login
      </button>
    </>
  );
}
```

### Explanation

- Context can share **state + updater function**
- Very common for authentication logic

---

## 7. Creating a Custom Context Provider (Best Practice)

```jsx
// UserContext.js
import { createContext, useState } from 'react';

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState('Guest');

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
```

```jsx
// App.jsx
import { UserProvider } from './UserContext';
import Profile from './Profile';

function App() {
  return (
    <UserProvider>
      <Profile />
    </UserProvider>
  );
}
```

### Explanation

- Keeps context logic **clean and reusable**
- Industry-preferred structure

---

## 8. Multiple Contexts Example

```jsx
<ThemeContext.Provider value="dark">
  <UserContext.Provider value="Anubhav">
    <Dashboard />
  </UserContext.Provider>
</ThemeContext.Provider>
```

### Explanation

- React allows **multiple contexts**
- Each context manages its own concern

---

## 9. Context API vs Props

| Props | Context |
| --- | --- |
| Passed manually | Passed globally |
| Best for parent-child | Best for global data |
| Simple | Powerful |
| No performance issue | Overuse can cause re-renders |


