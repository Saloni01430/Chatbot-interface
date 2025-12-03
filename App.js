import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./components/Home/Home";
import InboxPage from "./pages/InboxPage";
import Notfound from "./pages/Notfound";
import Feature from "./pages/Feature";
import Helps from "./pages/Help";
import About from "./pages/About";
import MessageView from "./components/Inbox/MessageView";

import HelpMessage from "./components/navList/HelpMessage";
import ContactPage from "./pages/ContactPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Notfound />} />
      <Route path="/home" element={<Home />} />
      <Route path="/signUp" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/Inbox" element={<InboxPage />} />
      <Route path="/inbox/:inboxId" element={<MessageView />} />

      {/* just for nav bar */}
      <Route path="/features" element={<Feature />} />
      <Route path="/help" element={<Helps />} />
      <Route path="/about" element={<About />} />
      <Route path="/helpmessage" element={<HelpMessage />}></Route>
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
};

export default App;
