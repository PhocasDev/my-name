// import React, { useState } from "react";
// const ProductCard = ({ name, price, status }) => {
//     const[isLicked , setIsLicked] = useState(false)
//     return (
//         <div className="bg-gray-400 rounded-2xl py-10 px-10 text-white text-2xl">

//             <h1> Name: {name}</h1>
//             <h1>Price: {price}</h1>
//             <h1> Status: {price === 0 ? "false" : "true"}</h1>
//             <div className="flex justify-between">
//                 <p onClick={ () =>setIsLicked(prevIsLicked => !prevIsLicked)}>Link:{isLicked ? "❤️" : "💙"} </p>
//                 <button className="bg-red-300 px-1 text-white">Add Card</button>
//             </div>
//         </div>
//     );
// }
// export default ProductCard;