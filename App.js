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

const resList = [
  {
    id: 1,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2026/3/5/75938d65-bdbb-4daf-97cd-c2767cad634d_e84ff5ce-e974-4290-981c-e445f45226af.JPG",
    resName: "Pista House",
    cuisine: "Biryani, Mandi, Chinese, Shawarma",
    rating: "4.2",
    time: "36 minutes",
  },
  {
    id: 2,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2026/5/15/e38cea3a-11ef-4845-82bb-ef5543e96e11_ea87c679-72a6-46e7-9793-dc467088cc99.png",
    resName: "Mandi 36",
    cuisine: "Biryani, Mandi, Soups, Shawarma",
    rating: "4.3",
    time: "32 minutes",
  },
  {
    id: 3,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2025/11/15/03ef4b8d-df10-4723-baaa-21d27cec9c1b_645e38fc-e8d0-4fba-868e-496725cca8a5.jpeg",
    resName: "Paradise",
    cuisine: "Biryani, Kebabs, North Indian",
    rating: "4.4",
    time: "30 minutes",
  },
  {
    id: 4,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/ulvpdwr38b931evdxgya",
    resName: "Mehfil",
    cuisine: "Biryani, Chinese, Tandoori",
    rating: "4.1",
    time: "28 minutes",
  },
  {
    id: 5,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/7/1/d9445cad-8773-4209-8165-adcf80f9866f_613915.JPG",
    resName: "KFC",
    cuisine: "Burger, Fried Chicken, Beverages",
    rating: "4.0",
    time: "24 minutes",
  },
  {
    id: 6,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_366/f1b907b0b8f86c62e4fc347c6b1434e6",
    resName: "Domino's Pizza",
    cuisine: "Pizza, Garlic Bread, Desserts",
    rating: "4.3",
    time: "25 minutes",
  },
  {
    id: 7,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2026/6/18/bd9ee46c-38c0-41c1-97b8-55f098d96a02_23759.JPG",
    resName: "McDonald's",
    cuisine: "Burger, Fries, Wraps",
    rating: "4.2",
    time: "20 minutes",
  },
  {
    id: 8,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/3c6e56a7-3400-4413-ab8d-c4def8da598e_663781.jpg",
    resName: "Subway",
    cuisine: "Sandwiches, Salads, Wraps",
    rating: "4.1",
    time: "22 minutes",
  },
  {
    id: 9,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/a4ffed13eb197c6df43dfe1c756560e5",
    resName: "Behrouz Biryani",
    cuisine: "Biryani, Mughlai",
    rating: "4.5",
    time: "34 minutes",
  },
  {
    id: 10,
    image: "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2026/6/15/bf914dfb-b9b5-49bb-aa59-af8b06983a1d_208191.JPG",
    resName: "Pizza Hut",
    cuisine: "Pizza, Pasta, Garlic Bread",
    rating: "4.0",
    time: "29 minutes",
  },
];
