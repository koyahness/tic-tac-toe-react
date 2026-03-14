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
      <button className="square">1</button>
      <button className="square">2</button>
      <button className="square">3</button>
    </div>
    
    <div className="board-row">
      <button className="square">4</button>
      <button className="square">5</button>
      <button className="square">6</button>
    </div>
    
    <div className="board-row">
      <button className="square">7</button>
      <button className="square">8</button>
      <button className="square">9</button>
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
 function Square() {
  return <button className="square">1</button>;
}