import React from "react";

function SlideProductLoading() {
  return ( 
    <div className="loading_SlideProduct">  
     {/* // You can style this div to look like a loading skeleton */}
      <div className="slide_products slide">
        <div className="container">
          <div className="top_slide">
            <h2 className="skeltion"></h2>
            <p className="skeltion"></p>
          </div>

          <div className="prodcuts_loading">  
            {/* // Style this div to contain the loading skeletons for the products */}
            <div className="product"> 
              <div className="img_product skeltion"></div>
              <div className="content skeltion"></div>
              <div className="content skeltion"></div>
            </div>

            <div className="product">
              <div className="img_product skeltion"></div>
              <div className="content skeltion"></div>
              <div className="content skeltion"></div>
            </div>

            <div className="product">
              <div className="img_product skeltion"></div>
              <div className="content skeltion"></div>
              <div className="content skeltion"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SlideProductLoading;
