import React, { useLayoutEffect } from "react";

const BlankLayout = ({ title, children }) => {
  useLayoutEffect(() => {
    document.title = `InteliSparkz - ${title}`;
  });
  return <div>{children}</div>;
};

export default BlankLayout;
