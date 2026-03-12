import React from "react";
import Navbar from "./Navbar";
import Card from "./Card";
import Grid from "./Grid";
import Footer from "./Footer";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
  const cards = [
    "card title 1",
    "card title 2",
    "card title 3",
    "card title 4",
  ];
  return (
    <div className="">
      <Navbar />
      <Grid />
      <div className="row">
        {cards.map((card, index) => (
          <div className="col-12 col-lg-3" key={index}>
            <Card info={card} />
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Home;

