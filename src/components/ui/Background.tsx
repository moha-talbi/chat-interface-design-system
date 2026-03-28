import React from "react";

interface BackgroundProps {
  children?: React.ReactNode;
}

const Background: React.FC<BackgroundProps> = ({ children }) => {
  return (
    <div className="app-background">
      {children}
    </div>
  );
};

export default Background;
