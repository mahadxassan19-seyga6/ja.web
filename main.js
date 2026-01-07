// ============================================
// Chapter 7: Objects in JavaScript
// ============================================

// ----------------------------
// 1. What is an Object?
// ----------------------------
// An object in JavaScript is a special data type used to store data in the form of key-value pairs.
// Each key is a string, and each value can be any data type.

// Example: Representing a student
const student = {
  name: "Ali",
  age: 22,
  grade: "A",
  courses: ["Math", "Physics", "Programming"]
};

// ----------------------------
// 2. Why Use Objects?
// ----------------------------
// Objects allow you to store structured data together — making your code cleaner and easier to manage.

// Instead of:
const studentName = "Ali";
const studentAge = 22;
const studentGrade = "A";

// Use an object:
const studentObject = {
  name: "Ali",
  age: 22,
  grade: "A"
};

// ----------------------------
// 3. Creating Objects
// ----------------------------

// Method 1: Object Literal Notation
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2020
};

// Method 2: Constructor Function
function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
}
const student1 = new Student("Sara", 21, "B");

// Method 3: ES6 Class Syntax
class Car {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}
const myCar = new Car("Honda", 2022);

// ----------------------------
// 4. Accessing Object Properties
// ----------------------------

// Dot Notation
console.log(student.name); // Output: Ali

// Bracket Notation
console.log(student["age"]); // Output: 22

// ----------------------------
// 5. Modifying Object Properties
// ----------------------------

student.age = 23; // Dot notation
student["grade"] = "A+"; // Bracket notation

// ----------------------------
// 6. Adding New Properties
// ----------------------------

student.phone = "0551234567"; // Dot notation
student["nationality"] = "Saudi"; // Bracket notation

// ----------------------------
// 7. Methods in Objects
// ----------------------------
// Methods are functions stored as object properties.

const calculator = {
  add: function(a, b) {
    return a + b;
  },
  subtract(a, b) { // Shorthand syntax
    return a - b;
  }
};

console.log(calculator.add(5, 3)); // Output: 8
console.log(calculator.subtract(10, 4)); // Output: 6

// ----------------------------
// 8. Iteration in Objects
// ----------------------------

const person = {
  name: "Mohammed",
  age: 30,
  job: "Engineer"
};

// for...in loop
console.log("for...in loop:");
for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}

// Object.keys()
console.log("Object.keys():", Object.keys(person)); // ["name", "age", "job"]

// Object.values()
console.log("Object.values():", Object.values(person)); // ["Mohammed", 30, "Engineer"]

// Object.entries()
console.log("Object.entries():");
Object.entries(person).forEach(([key, value]) => {
  console.log(`${key}: ${value}`);
});

// ----------------------------
// 9. JSON in JavaScript
// ----------------------------
// JSON stands for JavaScript Object Notation.
// It is a lightweight format for storing and exchanging data.

// Example JSON string
const jsonString = '{"name":"Fatima","age":25,"city":"Riyadh"}';

// Convert JSON string to JavaScript object
const jsonObject = JSON.parse(jsonString);
console.log("Parsed JSON:", jsonObject);

// Convert JavaScript object to JSON string
const jsObject = { name: "Khalid", age: 28, city: "Jeddah" };
const newJsonString = JSON.stringify(jsObject);
console.log("JSON string:", newJsonString);

// ----------------------------
// 10. Advanced Example: Student Management
// ----------------------------

class StudentRecord {
  constructor(id, name, major) {
    this.id = id;
    this.name = name;
    this.major = major;
    this.grades = [];
  }

  addGrade(grade) {
    this.grades.push(grade);
  }

  calculateAverage() {
    if (this.grades.length === 0) return 0;
    const sum = this.grades.reduce((total, grade) => total + grade, 0);
    return sum / this.grades.length;
  }

  displayInfo() {
    console.log(`ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Major: ${this.major}`);
    console.log(`Grades: ${this.grades.join(", ")}`);
    console.log(`Average: ${this.calculateAverage().toFixed(2)}`);
  }
}

// Usage
const studentRecord1 = new StudentRecord(1001, "Noura", "Computer Science");
studentRecord1.addGrade(95);
studentRecord1.addGrade(88);
studentRecord1.addGrade(92);
studentRecord1.displayInfo();

// ============================================
// End of Chapter 7 Examples
// ============================================



// ============================================
// Chapter 8: Document Object Model (DOM)
// ============================================

// ----------------------------
// 1. What is the DOM?
// ----------------------------
// The Document Object Model (DOM) is an interface that allows programs and scripts 
// to access and modify the content, style, and structure of a document.

console.log("=== DOM Introduction ===");

// ----------------------------
// 2. DOM Tree Structure
// ----------------------------
// When a browser loads an HTML document, it converts it into a tree structure made of objects.
// The document object is the root of the DOM tree.

console.log("Document object:", document);
console.log("Document title:", document.title);
console.log("Document URL:", document.URL);

// ----------------------------
// 3. Types of Nodes in DOM
// ----------------------------
// Element Nodes: Represent HTML tags
// Attribute Nodes: Represent attributes like href, src, id, class
// Text Nodes: Represent text content
// Document Nodes: Represent the entire document
// Comment Nodes: Represent comments

// ----------------------------
// 4. Selecting Elements
// ----------------------------

console.log("\n=== Selecting Elements ===");

// Method 1: getElementById()
// Selects element by its unique ID
const elementById = document.getElementById("content");
console.log("Element by ID:", elementById);

// Example: Changing style with getElementById
if (elementById) {
    elementById.style.background = "blue";
    elementById.style.color = "white";
    elementById.style.padding = "10px";
}

// Method 2: getElementsByClassName()
// Returns HTMLCollection of elements with specified class
const elementsByClass = document.getElementsByClassName("myClass");
console.log("Elements by Class:", elementsByClass);

// Convert HTMLCollection to array to use array methods
const classArray = Array.from(elementsByClass);
classArray.forEach((el, index) => {
    el.style.border = "2px solid green";
    el.textContent = `Element ${index + 1} with class 'myClass'`;
});

// Method 3: getElementsByTagName()
// Returns HTMLCollection of elements with specified tag
const paragraphs = document.getElementsByTagName("p");
console.log("Paragraph elements:", paragraphs);

const pArray = Array.from(paragraphs);
pArray.forEach((p, index) => {
    p.style.fontSize = `${16 + index}px`;
});

// Method 4: querySelector()
// Selects FIRST element matching CSS selector
const firstPara = document.querySelector("p");
console.log("First paragraph:", firstPara);

const firstBox = document.querySelector(".box");
console.log("First element with class 'box':", firstBox);

const firstListItem = document.querySelector("ul li");
console.log("First list item:", firstListItem);

// Method 5: querySelectorAll()
// Selects ALL elements matching CSS selector
const allParagraphs = document.querySelectorAll("p");
console.log("All paragraphs (NodeList):", allParagraphs);

allParagraphs.forEach((p, index) => {
    p.style.margin = "5px";
    p.dataset.index = index; // Add data attribute
});

const allBoxes = document.querySelectorAll(".box");
console.log("All elements with class 'box':", allBoxes);

// ----------------------------
// 5. Changing HTML Elements
// ----------------------------

console.log("\n=== Changing HTML Elements ===");

// Example 1: Get HTML content
const myElement = document.getElementById("myId");
if (myElement) {
    console.log("HTML content:", myElement.innerHTML);
    console.log("Text content:", myElement.textContent);
}

// Example 2: Get attribute value
const link = document.querySelector("a");
if (link) {
    console.log("Href attribute:", link.getAttribute("href"));
    console.log("Direct access:", link.href);
}

// Example 3: Set CSS style
const styleElement = document.getElementById("styleDemo");
if (styleElement) {
    styleElement.style.color = "red";
    styleElement.style.fontWeight = "bold";
    styleElement.style.backgroundColor = "#f0f0f0";
}

// Example 4: Set text content
const textElement = document.getElementById("textDemo");
if (textElement) {
    textElement.textContent = "This text was changed by JavaScript!";
}

// Example 5: Set class name
const classElement = document.getElementById("classDemo");
if (classElement) {
    classElement.className = "new-class active highlighted";
    // Or use classList for better control
    classElement.classList.add("additional-class");
    classElement.classList.remove("old-class");
    classElement.classList.toggle("toggled");
}

// ----------------------------
// 6. Adding and Deleting Elements
// ----------------------------

console.log("\n=== Adding and Deleting Elements ===");

// Create a container for our examples
const demoContainer = document.createElement("div");
demoContainer.id = "demoContainer";
demoContainer.style.border = "2px dashed #ccc";
demoContainer.style.padding = "20px";
demoContainer.style.margin = "20px 0";
document.body.appendChild(demoContainer);

// Example 1: Create element
const newDiv = document.createElement("div");
newDiv.id = "newDiv";
newDiv.textContent = "This is a newly created div element";
newDiv.style.padding = "10px";
newDiv.style.backgroundColor = "#e0e0e0";
demoContainer.appendChild(newDiv);

// Example 2: Create element with attributes
const newLink = document.createElement("a");
newLink.href = "https://www.example.com";
newLink.textContent = "Visit Example.com";
newLink.target = "_blank";
newLink.style.display = "block";
newLink.style.margin = "10px 0";
demoContainer.appendChild(newLink);

// Example 3: Remove element
const removeButton = document.createElement("button");
removeButton.textContent = "Remove New Div";
removeButton.style.margin = "10px";
removeButton.onclick = function() {
    if (document.getElementById("newDiv")) {
        demoContainer.removeChild(newDiv);
        console.log("Element removed successfully");
    }
};
demoContainer.appendChild(removeButton);

// Example 4: Replace element
const oldElement = document.createElement("div");
oldElement.id = "oldElement";
oldElement.textContent = "This is the old element";
oldElement.style.padding = "10px";
oldElement.style.backgroundColor = "#ffcccc";
demoContainer.appendChild(oldElement);

const replaceButton = document.createElement("button");
replaceButton.textContent = "Replace Element";
replaceButton.style.margin = "10px";
replaceButton.onclick = function() {
    const newElement = document.createElement("div");
    newElement.id = "newElement";
    newElement.textContent = "This is the NEW element!";
    newElement.style.padding = "10px";
    newElement.style.backgroundColor = "#ccffcc";
    
    demoContainer.replaceChild(newElement, oldElement);
    console.log("Element replaced successfully");
};
demoContainer.appendChild(replaceButton);

// Example 5: Insert element before another element
const referenceElement = document.createElement("div");
referenceElement.id = "referenceElement";
referenceElement.textContent = "Reference Element (new elements will be inserted before this)";
referenceElement.style.padding = "10px";
referenceElement.style.backgroundColor = "#ccccff";
demoContainer.appendChild(referenceElement);

const insertButton = document.createElement("button");
insertButton.textContent = "Insert Element Before";
insertButton.style.margin = "10px";
insertButton.onclick = function() {
    const insertedElement = document.createElement("div");
    insertedElement.textContent = "Inserted before reference element";
    insertedElement.style.padding = "10px";
    insertedElement.style.backgroundColor = "#ffffcc";
    
    demoContainer.insertBefore(insertedElement, referenceElement);
    console.log("Element inserted before reference element");
};
demoContainer.appendChild(insertButton);

// Example 6: Working with forms
const formDemo = document.createElement("form");
formDemo.id = "demoForm";
formDemo.innerHTML = `
    <h3>Form Example</h3>
    <div>
        <label for="name">Name:</label>
        <input type="text" id="name" name="name">
    </div>
    <div>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email">
    </div>
    <button type="button" id="submitBtn">Submit</button>
`;
demoContainer.appendChild(formDemo);

// Access form elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const submitBtn = document.getElementById("submitBtn");

if (submitBtn) {
    submitBtn.onclick = function() {
        console.log("Form submitted!");
        console.log("Name:", nameInput.value);
        console.log("Email:", emailInput.value);
        
        // Clear form
        nameInput.value = "";
        emailInput.value = "";
    };
}

// ----------------------------
// 7. Event Handling Examples
// ----------------------------

console.log("\n=== Event Handling ===");

// Create event demo section
const eventDemo = document.createElement("div");
eventDemo.id = "eventDemo";
eventDemo.innerHTML = "<h3>Event Handling Demo</h3>";
eventDemo.style.border = "2px solid #333";
eventDemo.style.padding = "20px";
eventDemo.style.margin = "20px 0";
demoContainer.appendChild(eventDemo);

// Click event
const clickButton = document.createElement("button");
clickButton.textContent = "Click Me!";
clickButton.style.margin = "10px";
clickButton.style.padding = "10px 20px";
clickButton.onclick = function() {
    console.log("Button clicked!");
    eventDemo.style.backgroundColor = getRandomColor();
};
eventDemo.appendChild(clickButton);

// Mouse events
const hoverDiv = document.createElement("div");
hoverDiv.textContent = "Hover over me!";
hoverDiv.style.padding = "20px";
hoverDiv.style.margin = "10px";
hoverDiv.style.backgroundColor = "#f0f0f0";
hoverDiv.style.cursor = "pointer";

hoverDiv.onmouseover = function() {
    hoverDiv.style.backgroundColor = "#ffcc00";
    console.log("Mouse over div");
};

hoverDiv.onmouseout = function() {
    hoverDiv.style.backgroundColor = "#f0f0f0";
    console.log("Mouse out of div");
};

hoverDiv.onclick = function() {
    hoverDiv.textContent = "Clicked! " + new Date().toLocaleTimeString();
};
eventDemo.appendChild(hoverDiv);

// Input event
const inputField = document.createElement("input");
inputField.type = "text";
inputField.placeholder = "Type something...";
inputField.style.margin = "10px";
inputField.style.padding = "5px";

inputField.oninput = function(e) {
    console.log("Input changed:", e.target.value);
};

inputField.onkeypress = function(e) {
    if (e.key === "Enter") {
        console.log("Enter pressed with value:", inputField.value);
    }
};
eventDemo.appendChild(inputField);

// ----------------------------
// 8. Utility Functions
// ----------------------------

// Helper function to generate random color
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Function to demonstrate DOM traversal
function demonstrateTraversal() {
    console.log("\n=== DOM Traversal ===");
    
    const element = document.getElementById("demoContainer");
    if (element) {
        console.log("Parent:", element.parentNode);
        console.log("Children:", element.children);
        console.log("First Child:", element.firstElementChild);
        console.log("Last Child:", element.lastElementChild);
        console.log("Next Sibling:", element.nextElementSibling);
        console.log("Previous Sibling:", element.previousElementSibling);
    }
}

// Call traversal demonstration
demonstrateTraversal();

// ----------------------------
// 9. Complete Example: Dynamic List
// ----------------------------

console.log("\n=== Dynamic List Example ===");

const listContainer = document.createElement("div");
listContainer.innerHTML = "<h3>Dynamic List</h3>";
listContainer.style.margin = "20px 0";
demoContainer.appendChild(listContainer);

// Create list
const ul = document.createElement("ul");
ul.id = "dynamicList";
listContainer.appendChild(ul);

// Add input and button for adding items
const itemInput = document.createElement("input");
itemInput.type = "text";
itemInput.placeholder = "Enter item text";
itemInput.style.marginRight = "10px";

const addButton = document.createElement("button");
addButton.textContent = "Add Item";
addButton.onclick = function() {
    if (itemInput.value.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = itemInput.value;
        
        // Add delete button to each item
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.style.fontSize = "12px";
        deleteBtn.onclick = function() {
            ul.removeChild(li);
        };
        
        li.appendChild(deleteBtn);
        ul.appendChild(li);
        itemInput.value = "";
    }
};

listContainer.appendChild(itemInput);
listContainer.appendChild(addButton);

// Add initial items
const initialItems = ["First item", "Second item", "Third item"];
initialItems.forEach(itemText => {
    const li = document.createElement("li");
    li.textContent = itemText;
    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.style.fontSize = "12px";
    deleteBtn.onclick = function() {
        ul.removeChild(li);
    };
    
    li.appendChild(deleteBtn);
    ul.appendChild(li);
});

// ============================================
// End of Chapter 8 Examples
// ============================================

console.log("\n=== Chapter 8 Complete ===");
console.log("All DOM examples have been executed.");
console.log("Check the page to see the visual results.");