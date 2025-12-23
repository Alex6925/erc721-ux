import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ChainInfo from "./pages/ChainInfo";
import FakeBayc from "./pages/FakeBayc";
import FakeBaycToken from "./pages/FakeBaycToken";
import FakeNefturians from "./pages/FakeNefturians";
import FakeNefturiansUser from "./pages/FakeNefturiansUser";
import FakeMeebits from "./pages/FakeMeebits";

export default function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Chain */}
      <Route path="/chain-info" element={<ChainInfo />} />

      {/* Fake BAYC */}
      <Route path="/fakeBayc" element={<FakeBayc />} />
      <Route path="/fakeBayc/:tokenId" element={<FakeBaycToken />} />

      {/* Fake Nefturians */}
      <Route path="/fakeNefturians" element={<FakeNefturians />} />
      <Route path="/fakeNefturians/:address" element={<FakeNefturiansUser />} />

      {/* Fake Meebits */}
      <Route path="/fakeMeebits" element={<FakeMeebits />} />
    </Routes>
  );
}