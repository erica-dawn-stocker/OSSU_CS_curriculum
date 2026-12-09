## 1 - Online Listener
```jsx
useEffect(() => {
    // Add event listener when component mounts
    window.addEventListener("online", handleOnline);

    // Remove event listener when component unmounts
    return () => window.removeEventListener("online", handleOnline);
    }, []);
```

## 2 - Resize Listener
```jsx
useEffect(() => {
    // Set up resize event listener
    window.addEventListener('resize', handleResize);

    // Clean up to prevent memory leaks
    return () => window.removeEventListener('resize', handleResize);
}, []);
```

## 3 - Timer
```jsx
useEffect(() => {
    // Start interval
    const intervalId = setInterval(() => {
        setCount(prev => prev + 1);
    }, 1000);
    // Clear interval when component unmounts
    return () => clearInterval(intervalId)    
}, [])
```

## 4 - Changing Dependency
```jsx
useEffect(() => {
    // Log current search term 
    console.log(searchTerm);
    // Run again when searchTerm changes
}, [searchTerm]);
```

## 5 - Cleanup Required?

| Effect | Cleanup |
|--------|---------|
| Updating `document.title` | Not needed |
| Starting an interval | `clearInterval()` |
| Adding a keyboard event listener | `removeEventListener()` |
| Logging a state value | Not needed |
| Opening a WebSocket | `socket.close()` |
| Subscribing to notifications | `unsubscribe()` (depending on the library) |
| Starting a timeout | `clearTimeout()` |

## 6 - Remove Item by Value
```jsx
// Remove every item equal to selectedItem 
setCart((currentCart) => 
    currentCart.filter((item) => item !== selectedItem)
);
```

## 7 - Remove Item by Index
```jsx
setCart((currentCart) => {
    // return array that excludes the clicked item
    return currentCart.filter((_, index) => index !== clickedIndex);
})
```

## 9 - Toggle an Item
```jsx
const toggleItem = ({target}) => {
    const selectedItem = target.value;

    setItems((prev) => {
        // check if selectedItem has been clicked
        if (prev.includes(selectedItem)) {
            // Remove selected item from the array
            return prev.filter(item => item !== selectedItem);
        } else {
            // Add selected item to array
            return [selectedItem, ...prev];
        }
    });
}
```

## 10 - Event Target
```jsx
const handleChange = (event) => {
    // Get name from user input
    setName(event.target.value);
};

// With destructuring
const handleChange = ({target}) => {
    setName(target.value);
};
```

## 11 - Controlling Input
```jsx
// User inputs name
// onChange calls handleChange
// handleChange calls setName
// React updates name
// value={name} updates display

const handleChange = ({ target }) => {
    // Get name from input
    setName(target.value)
}

<div>
    <input
        type="text"
        value={name}
        onChange={handleChange}
    />
</div>
```

## 12 - Previous state
```jsx
// Use the callback because the new state is 
// based on the previous state
setCount((previousCount) => previousCount + 1);
```

## 13 - Dependency Array Comparison
* No dependency array - The effect runs after every render
* Empty dependency array - The effect runs only on initial render
* A dependency array containing count - The effect runs on initial render and when count changes

## 14 - Structural Error
* `intervalId` is unavailable because it is declared inside `useEffect`, so it is outside the scope of the component-level cleanup function.
* The first `return` exits the component, so the JSX return is never reached.
* The cleanup function belongs inside `useEffect` and must be returned from it.

Corrected code:
```jsx
export default function Timer() {
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime((previousTime) => previousTime + 1);
    }, 1000);
    return () => {
        clearInterval(intervalId);
    };
  }, []);

  return <h1>{time}</h1>;
```

## 15 - Fix Cleanup
```jsx
useEffect(() => {
    window.addEventListener("online", handleOnline);
    // Clean up eventListener
    return () => {
        window.removeEventListener("online", handleOnline)
    }
}, [])
```

## 16 - Missing Return
React does not recognize the cleanup function because it is not return from within useEffect()

Corrected Code:
```jsx
useEffect(() => {
  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
```

## 17 - Time Scope
```jsx
useEffect(() => {
    // Start interval from inside useEffect
    const intervalId = setInterval(() => {
        setCount(prev => prev + 1);
    }, 1000);
    // Cleanup can access intervalId because
    // it's in the same scope
    return () => clearInterval(intervalId)    
}, []) 
```

## 18 - Component body or effect?
- Calculating a total from props - component body - No side effect happened
- Starting an interval - useEffect - interfacing outside React
- Returning JSX - component body - the component's job is to return the UI to render
- Adding a window event listener - useEffect - it interacts with something outside React
- Filtering an array for display - component Body - solely calculating what should be rendered
- Updating document.title - useEffect - it changes something outside React (the browser's document)
- Declaring an event handler - component body - Only defining a function that may be called later
- Opening a WebSocket - useEffect - creates a connection to something outside React

## 19 - Calling vs Assigning
// Incorrect - Tries to assign a value to useEffect
useEffect = (() => {
  console.log("Hello");
}, []);

// Correct - is called as a function
useEffect(() => {
  console.log("Hello");
}, []);

## 20 - Small Timer Component
```jsx
import { useState, useEffect } from "react"

export default function SmallTimer() {
    // Store the elapsed time
    const [time, setTime] = useState(0);
    useEffect(() => {
        // Set time to increase by 1 every second
        const intervalId = setInterval(() => {
        setTime((previousTime) => previousTime + 1);
        }, 1000);
        // Clear interval
        return () => {
            clearInterval(intervalId);
        };
      }, [])
    // Render elapsed time
    return <h1>Elapsed Time: {time}</h1>;
}
```
