import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import CreateGroup from "../pages/CreateGroup";
import GroupDashboard from "../pages/GroupDashboard";
import Settlement from "../pages/Settlement";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<CreateGroup />} />
      <Route path="/group/:groupId" element={<GroupDashboard />} />
      <Route path="/group/:groupId/settlement" element={<Settlement />} />
    </Routes>
  );
};

export default AppRoutes;
