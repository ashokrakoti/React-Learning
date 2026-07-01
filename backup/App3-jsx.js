import React from "react";
import ReactDom from "react-dom/client";

// JSX - html/Xml like syntax
// it is not html inside js
//it is a syntactical sugar over the react to make dev life easier

//this is 
const Title = () => <h1 id="heading">Title!! Namaste React using JSX !</h1>;

const HeadingComponent = () => (
    <div id="container" >
        <Title/>
        <h1 className="Heading">this is react functional component</h1>
    </div>
);

const root = ReactDom.createRoot(document.getElementById("root"));

root.render(<HeadingComponent/>);
