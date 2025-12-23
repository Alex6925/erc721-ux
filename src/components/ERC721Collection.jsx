import { useState } from "react";
import { ethers } from "ethers";


const getEthereumProvider = () => {
  if (!window.ethereum) return null;

  if (window.ethereum.providers?.length) {
    return window.ethereum.providers.find((p) => p.isMetaMask);
  }

  if (window.ethereum.isMetaMask) {
    return window.ethereum;
  }

  return null;
};


export default function ERC721Collection({ title, address, abi }) {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadMyNFTs = async () => {
    const eth = getEthereumProvider();
    if (!eth) {
      alert("MetaMask not found");
      return;
    }

    try {
      setLoading(true);

      const provider = new ethers.providers.Web3Provider(eth);
      await provider.send("eth_requestAccounts", []);
      const signer = provider.getSigner();
      const userAddress = await signer.getAddress();

      const contract = new ethers.Contract(address, abi, provider);


      const sentFilter = contract.filters.Transfer(userAddress, null);
      const receivedFilter = contract.filters.Transfer(null, userAddress);

      const sentEvents = await contract.queryFilter(sentFilter, 0, "latest");
      const receivedEvents = await contract.queryFilter(receivedFilter, 0, "latest");

      const owned = new Set();

      for (const e of receivedEvents) {
        owned.add(e.args.tokenId.toString());
      }

      for (const e of sentEvents) {
        owned.delete(e.args.tokenId.toString());
      }

      setTokens([...owned].sort((a, b) => Number(a) - Number(b)));
    } catch (err) {
      console.error(err);
      alert("Error while loading NFTs (see console)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>{title}</h3>

      <button onClick={loadMyNFTs} disabled={loading}>
        {loading ? "Loading..." : "Load my NFTs"}
      </button>

      <h4>My NFTs</h4>

      {tokens.length === 0 && !loading && <p>No NFT owned</p>}

      <ul>
        {tokens.map((id) => (
          <li key={id}>Token #{id}</li>
        ))}
      </ul>
    </div>
  );
}