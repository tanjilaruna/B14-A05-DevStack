My project name is TechStack Builder

### TechStack Builder
TechStack Builder is an interactive web application that allows users to explore, select, and manage different technologies in their own development stack. Users can browse technology cards, add their preferred technologies to a personal stack, and remove them whenever needed. The application provides a simple and user-friendly interface for organizing and managing development technologies.

Technologies Used 
* React
* TypeScript
* Tailwind CSS
* HTML5
* CSS3
* JavaScript

Key Project Features:

-Browse and explore different technology cards.
-Add and remove technologies from My Stack.
-Manage a personalized Technology Stack..

1. What is JSX, and why is it used in React?

JSX is a syntax that allows us to write HTML-like code inside JavaScript. It makes UI development easier in React.

2. What is the difference between Props and State?

* Props: Used to pass data from parent to child components.
* State: Used to manage data that can change within a component.

3. What does the useState hook do, and where did you use it in this project?

useState is a React Hook that manages component state. I used it to store and update the selected technologies in My Stack.

4. What does the useEffect hook do, and why did you need it to load the JSON data?

useEffect handles side effects in React. I used it to load technology data from a JSON file when the component mounted.

5. Why does every item in a .map() list need a unique key prop?

A unique key helps React identify which items have changed, been added, or removed.

6. What is conditional rendering? Show one place you used it?

Conditional rendering means displaying UI based on a condition. I used it to show an empty stack message when My Stack has no items.

Example:
{myStack.length === 0 && <p>Your stack is empty!</p>}

7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

* Parent to Child: By using props.
* Child to Parent: By passing a callback function as a prop and calling it from the child component.
