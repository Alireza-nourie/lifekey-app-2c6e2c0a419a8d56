
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Keys from "./pages/Keys";
import SecurityKeys from "./pages/SecurityKeys";
import RecoveryKeys from "./pages/RecoveryKeys";
import ApiKeys from "./pages/ApiKeys";
import DeviceKeys from "./pages/DeviceKeys";
import BackupKeys from "./pages/BackupKeys";
import UserKeys from "./pages/UserKeys";
import GenerateKey from "./pages/GenerateKey";
import AuditLog from "./pages/AuditLog";
import Settings from "./pages/Settings";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/keys" element={<Keys />} />
      <Route path="/keys/security" element={<SecurityKeys />} />
      <Route path="/keys/recovery" element={<RecoveryKeys />} />
      <Route path="/keys/api" element={<ApiKeys />} />
      <Route path="/keys/device" element={<DeviceKeys />} />
      <Route path="/keys/backup" element={<BackupKeys />} />
      <Route path="/keys/user" element={<UserKeys />} />
      <Route path="/generate" element={<GenerateKey />} />
      <Route path="/audit" element={<AuditLog />} />
      <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
