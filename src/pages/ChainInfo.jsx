import { useEffect, useState } from "react";
import { getProvider, getSigner } from "../utils/ethereum";

export default function ChainInfo() {
  const [chainId, setChainId] = useState(null);
  const [block, setBlock] = useState(null);
  const [address, setAddress] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const provider = getProvider();
        const signer = await getSigner();

        const network = await provider.getNetwork();
        const latestBlock = await provider.getBlockNumber();
        const userAddress = await signer.getAddress();

        setChainId(network.chainId.toString());
        setBlock(latestBlock);
        setAddress(userAddress);
      } catch (err) {
        console.error("Error loading chain info:", err);
      }
    }

    load();
  }, []);

  return (
    <div style={{ color: "white", fontSize: "20px" }}>
      <h1>Chain Info</h1>
      <p><strong>Chain ID:</strong> {chainId}</p>
      <p><strong>Last Block:</strong> {block}</p>
      <p><strong>Your Address:</strong> {address}</p>
    </div>
  );
}