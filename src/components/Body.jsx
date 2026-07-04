import { useState } from "react";
import resList from "../utils/mockdata";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
//let [listOfRestaurants, setListOfRestuarants] = useState(resList);
    const arr = useState(resList);
    //let [listOfRestaurants, setListOfRestuarants]  = arr; 
    let listOfRestaurants = arr[0];
    let setListOfRestuarants = arr[1];
    //above 4 lines are description of what is happening in line 1 of the Body.
    //it is nothing but desctructuring of array in JS.
    return (
        <div className="body">
            <div className="search">Search</div>
                <button className="filter-btn"
                    onClick={() => {
                       const filteredResList = listOfRestaurants.filter(
                        (restaurant) => restaurant.rating >= 4
                       );     
                       console.log(listOfRestaurants);
                       setListOfRestuarants(filteredResList);
                    }}
                >Top Rated Restaurants</button>
            <div className="res-container">
                {listOfRestaurants.map(restaurant => {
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