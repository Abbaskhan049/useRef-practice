// import { useRef } from "react";

// export default function App() {
//   const inputRef = useRef(null);

//   const handleFocus = () => {
//     inputRef.current.focus();
//   };

//   return (
//     <>
//       <input
//         ref={inputRef}
//         type="text"
//         placeholder="Enter your name"
//       />

//       <button onClick={handleFocus}>
//         Focus Input
//       </button>
//     </>
//   );
// }
import { useRef } from "react";

export default function App() {
  const countRef = useRef(0);

  const handleClick = () => {
    countRef.current += 1;
    console.log(countRef.current );
  };

  return (
    <>
        <button onClick={handleClick}>
        Click
      </button>
    </>
  );
}