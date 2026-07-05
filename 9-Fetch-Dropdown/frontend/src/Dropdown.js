import React, { useState, useEffect } from "react";
import axios from "axios";

const Dropdown = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        axios
        .get("http://localhost:5001/api/items")
        .then((response) => setItems(response.data))
        .catch((error) => console.error("Error fetching data:", error));
    }, []);

    return(
        <select>
            <option value="">select an item</option>
            {items.map((item) => (
                <option key={item._id} value={item.name}>
                    {item.name}
                </option>
            ))}
        </select>
    );
};

export default Dropdown;