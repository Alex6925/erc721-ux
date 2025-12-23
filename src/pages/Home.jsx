import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ color: "white", padding: "24px" }}>
      <h1>ERC721 UX</h1>
      <ul>
        <li><Link to="/chain-info">Chain Info</Link></li>
        <li><Link to="/fakeBayc">Fake BAYC</Link></li>
        <li><Link to="/fakeNefturians">Fake Nefturians</Link></li>
        <li><Link to="/fakeMeebits">Fake Meebits</Link></li>
      </ul>
    </div>
  );
}