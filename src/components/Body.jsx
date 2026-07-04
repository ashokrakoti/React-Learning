import resList from "../utils/mockdata";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
                {resList.map(restaurant => {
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