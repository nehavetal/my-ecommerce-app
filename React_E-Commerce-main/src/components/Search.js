import React, { useContext, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Search() {
  const [proName, setProName] = useState("");
  const { searchName } = useContext(ThemeContext);
//ThemeContext that handles the actual searching process.
  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (proName.trim() === "") return; 
    searchName(proName.trim());
    setProName(""); 
  };

  return (
    <form onSubmit={onSubmitHandler}>
      <input
        type="text"
        name="proName"
        value={proName}
        onChange={(e) => setProName(e.target.value)}
        className="form-control"
        placeholder="Search products..."
      />
      <br />
      <button className="btn btn-success" type="submit">
        Search
      </button>
    </form>
  );
}

export default React.memo(Search);
//It prevents unnecessary re-renders