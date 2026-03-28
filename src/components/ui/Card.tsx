import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export default function Card({ children }: CardProps) {
  return (
    <div className="card">

      <div className="card-header">
        <img
          src="/bubble-chat.png"
          alt="logo"
          className="card-logo"
        />
      </div>

      <div className="card-body">
        {children}
      </div>

    </div>
  );
}
