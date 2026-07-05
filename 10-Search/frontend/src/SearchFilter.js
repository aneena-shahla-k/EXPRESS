import React, { useState, useEffect } from "react";
import axios from "axios";

function SearchFilter() {
    const [items, setItems] = useState([]);   
    const [search, setSearch] = useState(""); 

    useEffect(() => {
        axios
            .get("http://localhost:5001/api/items")
            .then((response) => setItems(response.data)) 
            .catch((error) => console.error("Error fetching data:", error));
    }, []);

    const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <input className="inputSearch"
                type="text"
                placeholder="Search item..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <table border={1} className="searchtable">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Place</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredItems.map((item) => (
                        <tr key={item._id}>
                            <td>{item.name}</td>
                            <td>{item.age}</td>
                            <td>{item.place}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default SearchFilter;