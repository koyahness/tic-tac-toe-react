import { useState } from 'react';

/**The code in App.js creates a component. In React, a component is a piece of reusable code that represents a part of a user interface. Components are used to render, manage, and update the UI elements in your application. Let’s look at the component line by line to see what’s going on: */


/**
 * **The first line defines a function called Square.
 * 
 * The export JavaScript keyword makes this function accessible outside of this file.
 * 
 * The default keyword tells other files using your code that it’s the main function in your file
 * 
 * **The second line returns a button
 * The return JavaScript keyword means whatever comes after is returned as a value to the caller of the function
 * 
 * <button> is a JSX element. A JSX element is a combination of JavaScript code and HTML tags that describes what you’d like to display.
 * 
 * className="square" is a button property or prop that tells CSS how to style the button
 * 
 * X is the text displayed inside of the button
 * 
 * </button> closes the JSX element to indicate that any following content shouldn’t be placed inside the button.
 *  */


export default function Board() {
  return (
    <>
    {/* group the boxes into divs so that they dont come out in a single line
    also add numbering to the boxes */}
    {/* this make the tic-tac-toe board, function sqaure can be changed to board */}
    <div className="board-row">
      <Square/>
      <Square/>
      <Square/>
    </div>
    
    <div className="board-row">
      <Square/>
      <Square/>
      <Square/>
    </div>
    
    <div className="board-row">
      <Square/>
      <Square/>
      <Square/>
    </div>
  
    </>
    // Oh no! The squares are all in a single line, not in a grid like you need for our board. 
    // group the square into rows
  );
}

/**
 * React components need to return a single JSX element
 * and not multiple adjacent JSX elements like two buttons
 return <button className="square">X</button><button className="square">X</button>;

 * To fix this you can use Fragments (<> and </>) to wrap multiple adjacent JSX elements:
 * 
 */


/**
 * 
 * @returns Next, you’ll want to change the value of a square from empty to “X” when the user clicks on the square. With how you’ve built the board so far you would need to copy-paste the code that updates the square nine times (once for each square you have)! Instead of copy-pasting, React’s component architecture allows you to create a reusable component to avoid messy, duplicated code.
 */

/**
 * 
 * @returns First, you are going to copy the line defining your first square (<button className="square">1</button>) from your Board component into a new Square component:
 * 
 * Then you’ll update the Board component to render that Square component using JSX syntax:
 */
// function Square({ value }) indicates the Square component can be passed a prop called value.
//To “escape into JavaScript” from JSX, you need curly braces. Add curly braces around value in JSX like so:
 function Square() {

  const [value, setValue] = useState(null);
  // value stores the value and setValue is a function that can be used to change the value. The null passed to useState is used as the initial value for this state variable, so value here starts off equal to null.

  // Since the Square component no longer accepts props anymore, you’ll remove the value prop from all nine of the Square components created by the Board component:

  function handleClick() {
    setValue('X');
  }

  //you want the Square component to “remember” that it got clicked, and fill it with an “X” mark. To “remember” things, components use state
 
  //React provides a special function called useState that you can call from your component to let it “remember” things.

  return <button className="square"  onClick={handleClick}>{value}</button>; //all sqaures will display a "1"
  // To fix this, you will use props to pass the value each square should have from the parent component (Board) to its child (Square).
}

//make interactive component
/**
 * Let’s fill the Square component with an X when you click it. Declare a function called handleClick inside of the Square. Then, add onClick to the props of the button JSX element returned from the Square:
 * 
 */