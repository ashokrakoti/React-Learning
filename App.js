import React from "react";
import ReactDOM from "react-dom/client";

//main component holding all the app is called App component.

//header component.
const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src="https://www.logodesign.net/logo-new/burger-with-fries-on-side-7182ld.png?nwm=1&nws=1&industry=burger-fries&txt_keyword=All"/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

//example of inline styles using react . 
//in react we have the philosophy of having everything in JS code only
//we can have the styles defined like here. and use it inline .
//buttttttttt....... this is not recomended.- inline styles. 
const styleCard = {
    backgroundColor: "#f0f0f0",
};

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
            </div>
        </div>
    );
};

//as we have a lof of res-cards we will make a seperate component for it.
const RestaurantCard = () => {
    return (
        <div className="res-card" style={styleCard}>
            <img 
            className="res-logo"
            alt = "res-logo"
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/wj8oet6jaomuy3jqbxvs"/>
            <h3>Pista House</h3>
            <h4>Biryani, Kababs, Mandi, soups</h4>
            <h4>4.1 stars</h4>
            <h4>25 minutes</h4>
        </div>
    );
};


const AppLayout = () =>
{
    return (
        <div className="app">
            <Header/>
            <Body/>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout/>)
