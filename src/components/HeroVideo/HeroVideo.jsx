import React from "react";
import "./HeroVideo.scss";
import videoImag from "../../img/Video-bg.png"


const HeroVideo = () => {
  return (
      <section className="video-section">
        <div className="video-content">
          <div className="video-wrapper">
            <img src={videoImag}/>
          {/* <iframe width="560" height="315"
              src="http://www.youtube.com/watch?v=ERSAaQrUpbc"
              title="UzOPay Demo"
              frameBorder="0"
              allowFullScreen
            ></iframe> */}
          </div>
          <div>

          </div>
        </div>
      </section>
    );
};

export default HeroVideo;