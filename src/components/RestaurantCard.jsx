


//example of inline styles using react . 
//in react we have the philosophy of having everything in JS code only
//we can have the styles defined like here. and use it inline .
//buttttttttt....... this is not recomended.- inline styles. 
const styleCard = {
    backgroundColor: "#f0f0f0",
};


//as we have a lof of res-cards we will make a seperate component for it.
const RestaurantCard = ({restaurant}) => {
    
    return (
        <div className="res-card" style={styleCard}>
            <img 
            className="res-logo"
            alt = "res-logo"
            src={restaurant.image}/>
            <h3>{restaurant.resName}</h3>
            <h4>{restaurant.cuisine}</h4>
            <h4>{restaurant.rating}</h4>
            <h4>{restaurant.time}</h4>
        </div>
    );
};

export default RestaurantCard;

