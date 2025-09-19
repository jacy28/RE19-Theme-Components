// src/hocs/withTheme.jsx
import React, { useEffect } from "react";

const withTheme = (WrappedComponent) => {
  return ({ theme = "light", ...props }) => {
    useEffect(() => {
      if (theme === "dark") {
        document.body.classList.add("bg-gray-900", "text-white");
        document.body.classList.remove("bg-white", "text-gray-900");
      } else {
        document.body.classList.add("bg-white", "text-gray-900");
        document.body.classList.remove("bg-gray-900", "text-white");
      }
    }, [theme]);

    return <WrappedComponent {...props} />;
  };
};

export default withTheme;
