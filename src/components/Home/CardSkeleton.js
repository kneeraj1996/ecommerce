import React from "react";

const CardSkeleton = () => {
  return (
    <div className="flex flex-wrap justify-start ml-20">
      {[
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      ].map((item, index) => {
        return (
          <div
            key={index}
            className="w-[300px] h-[400px] bg-slate-200 m-2 rounded-md animate-pulse"
          >
            <div className="w-full h-[300px] mb-10 bg-slate-300 rounded-t-md"></div>
          </div>
        );
      })}
    </div>
  );
};

export default CardSkeleton;
