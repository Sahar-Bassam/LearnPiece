// NEVER MUTATE PROPS & NEVER MUTATE STATES!!!!!!!!

import React from "react";

const Search = ({searchTerm,setSearchTerm})=>{
    return(
        <div className="search">
<div>
    
    <img src="/src/assets/Vector.svg" alt="search" />
    <input type="text" 
    placeholder="Search through hundreds of educational books..." 
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}/>
    </div>            
        </div>
    )
}

export default Search;
