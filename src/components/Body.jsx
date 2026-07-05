import { useState } from "react";
import resList from "../utils/mockdata";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
    const [listOfRestaurants, setListOfRestuarants] = useState(resList);
    const [searchText, setSearchText] = useState("");
    const [showTopRated, setShowTopRated] = useState(false);

    const searchResults = listOfRestaurants.filter(
        (res)=> {
            const searchValue = searchText.toLowerCase();
            const searchableText = Object.values(res).join(" ").toLowerCase();

            const matchesSearch = !searchValue || searchableText.includes(searchValue);
            const mathesTopRated = !showTopRated || Number(res.rating) >= 4;

            return matchesSearch && mathesTopRated;
        });
    

    //above 4 lines are description of what is happening in line 1 of the Body.
    //it is nothing but desctructuring of array in JS.
    return (
        <div className="body">
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search for restaurants"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />

                <button className="filter-btn"
                    onClick={() => {
                       setShowTopRated((prev) => !prev);
                    }}
                >Top Rated Restaurants
                </button>

            </div>
            <div className="res-container">
                { searchResults.length === 0 ? (
                    <h1>No restaurants found</h1>
                ) :
                searchResults.map(
                restaurant => {
                //inside this we will create a <RestaurantCard/> for each iteration.
                return (
                    <RestaurantCard
                        key = {restaurant.id}
                        restaurant={restaurant}
                    />
                )
            })};
            </div>
        </div>
    );
};

export default Body; 