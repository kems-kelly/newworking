import React from "react";
import image from "../assets/image/img.png";
function Home() {
  return (
    <div className="flex lg:flex-row md:flex-col-reverse justify-center items-center gap-12 ">
      <div>
        <h1 className="text-8xl">My website</h1>
      </div>
      <div>
        <img src={image} alt="" />
      </div>
    </div>
  );
}

export default Home;
