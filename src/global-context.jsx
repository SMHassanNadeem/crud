// import { createContext, useReducer , useState } from "react";
// export const global = createContext()

// export function GlobalFun({ children }) {
//     const initialState = {
//     showText: false,
//     changeText: false
//   }
//   function reducer(state, action) {
//     switch (action.type) {
//       case 'SHOW-TEXT':
//         return {
//           ...state,
//           showText: true
//         }
//       case 'HIDE-TEXT':
//         return {
//           ...state,
//           showText: false   
//         }
//       case 'CHANGE-TEXT':
//         return {
//           ...state,
//           changeText: !state.changeText
//         }
        
//     }
//   }
//   const [state, dispatch] = useReducer(reducer, initialState)
//     return (
//         <global.Provider value={{ state,dispatch }}>
//             {children}
//         </global.Provider>
//     )
// }