import React from "react";
import { StudioApp } from "../studio/StudioApp";
import { ACTIVE_PROJECT } from "../projects/registry";

export const App: React.FC = () => {
  return <StudioApp project={ACTIVE_PROJECT} />;
};
