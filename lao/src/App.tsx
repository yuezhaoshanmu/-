/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ElderlyRecord from "./views/elderly/Record";
import ElderlyTimeline from "./views/elderly/Timeline";
import ElderlyFamily from "./views/elderly/Family";
import ChildSandbox from "./views/child/Sandbox";
import ChildMap from "./views/child/Map";
import ChildStars from "./views/child/Stars";
import ChildFriends from "./views/child/Friends";
import AdminDashboard from "./views/admin/Dashboard";
import Layout from "./components/Layout";
import Login from "./views/Login";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Elderly Side */}
        <Route path="/elderly" element={<Layout role="elderly" />}>
          <Route index element={<ElderlyRecord />} />
          <Route path="timeline" element={<ElderlyTimeline />} />
          <Route path="family" element={<ElderlyFamily />} />
        </Route>

        {/* Child Side */}
        <Route path="/child" element={<Layout role="child" />}>
          <Route index element={<ChildSandbox />} />
          <Route path="map" element={<ChildMap />} />
          <Route path="stars" element={<ChildStars />} />
          <Route path="friends" element={<ChildFriends />} />
        </Route>

        {/* Admin Side */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
