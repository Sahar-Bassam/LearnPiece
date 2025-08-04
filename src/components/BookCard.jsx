import React from "react";

const BookCard = ({info,onClick}) =>{
return(
     <div className="book-card cursor-pointer" onClick={onClick}>
      <img
        src={info.imageLinks?.thumbnail || ""}
        alt={info.title}
        className="w-full h-48 object-cover"/>

    
      <h3 className="mt-2 text-sm font-semibold">{info.title}</h3>
     

      <p className="text-xs text-gray-600">
        {info.authors?.join(", ") || "Unknown Author"}
      </p>
 
    </div>);
};
export default BookCard;
