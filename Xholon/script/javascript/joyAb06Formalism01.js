/**
 * Ken Webb, 20 May 2023
 * Joy of Abstraction, p. 67+, 6 Formalism
 * "TODO"
 * joyAb06Formalism01.js
 * 
 * ChatGPT
My starting point is a Turing Machine with an infinite tape.
I want to move along the tape, as if it's a 9 x 7 grid.
Write a set of functions in javascript that will allow movement from any location in the grid to any other location,
for example from (8,0) to (3,5).
The coordinates are 0-based, and are ordered as (x,y).

Certainly! Here's a set of JavaScript functions that allow movement from any location in a 9x7 grid represented by a Turing Machine with an infinite tape.
 */

(() => {
const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x)
const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x)

// Function to calculate the tape index from the coordinates
function calculateIndex(x, y) {
  // Assuming the tape is arranged in a row-major order
  return y * 9 + x;
}

// Function to calculate the coordinates from the tape index
function calculateCoordinates(index) {
  const x = index % 9;
  const y = Math.floor(index / 9);
  return { x, y };
}

// Function to move from one location to another on the tape
function moveToLocation(startX, startY, targetX, targetY) {
  var startIndex = calculateIndex(startX, startY);
  const targetIndex = calculateIndex(targetX, targetY);

  // Calculate the number of steps needed to move horizontally and vertically
  const horizontalSteps = targetX - startX;
  const verticalSteps = targetY - startY;

  // Move horizontally
  const horizontalDirection = horizontalSteps > 0 ? 1 : -1;
  for (let i = 0; i < Math.abs(horizontalSteps); i++) {
    // Perform the necessary operations to move horizontally
    // For example, if you're modifying the tape contents, update it here
    startIndex += horizontalDirection;
  }

  // Move vertically
  const verticalDirection = verticalSteps > 0 ? 1 : -1;
  for (let i = 0; i < Math.abs(verticalSteps); i++) {
    // Perform the necessary operations to move vertically
    // For example, if you're modifying the tape contents, update it here
    startIndex += 9 * verticalDirection;
  }

  // Calculate the final coordinates after movement
  const { x, y } = calculateCoordinates(startIndex);
  return { x, y };
}

// Example usage:
const startCoordinates = { x: 8, y: 0 };
const targetCoordinates = { x: 3, y: 5 };

const finalCoordinates = moveToLocation(
  startCoordinates.x,
  startCoordinates.y,
  targetCoordinates.x,
  targetCoordinates.y
);

console.log(`Moved from (${startCoordinates.x},${startCoordinates.y}) to (${finalCoordinates.x},${finalCoordinates.y})`);
})()

/**
In the above code, the calculateIndex function converts the coordinates (x, y) to the corresponding index on the tape, assuming a row-major order. The calculateCoordinates function does the reverse, converting the tape index back to (x, y) coordinates.

The moveToLocation function takes the starting coordinates (startX, startY) and the target coordinates (targetX, targetY) as inputs. It calculates the number of horizontal and vertical steps needed to reach the target location. Then, it iteratively moves horizontally and vertically, performing any necessary operations along the way (e.g., modifying the tape contents). Finally, it returns the final coordinates after the movement.

In the example usage, you can specify the starting and target coordinates and check the resulting movement by printing the output to the console.

Feel free to modify the code to fit your specific requirements or expand it with additional functionality as needed.
 */

