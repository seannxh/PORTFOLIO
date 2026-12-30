import React, { useCallback, useState } from "react";
import "./loadingimage.css";

// Shows a soft purple shimmer in the picture's own space until it arrives.
const LoadingImage: React.FC<React.ImgHTMLAttributes<HTMLImageElement>> = ({ className = "", ...props }) => {
  const [done, setDone] = useState(false);
  const checkCached = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setDone(true);
  }, []);

  return (
    <img
      {...props}
      ref={checkCached}
      onLoad={() => setDone(true)}
      onError={() => setDone(true)}
      className={done ? className : `${className} image-loading`}
    />
  );
};

export default LoadingImage;
