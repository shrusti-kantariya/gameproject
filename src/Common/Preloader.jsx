import React from "react";

function Preloader() {
  return (
    <div className="preloader">
      <button className="th-btn preloaderCls">CANCEL PRELOADER</button>
      <div className="preloader-inner">
        <span className="loader" />
      </div>
    </div>
  );
}

export default Preloader;
