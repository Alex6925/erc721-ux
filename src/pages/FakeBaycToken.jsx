import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ethers } from "ethers";

import { getSigner } from "../utils/ethereum";
import FakeBAYC_ABI from "../contracts/FakeBAYC.json";
import { BAYC_ADDRESS } from "../contracts/addresses";

export default function FakeBaycToken() {
  const { tokenId } = useParams();

  const [metadata, setMetadata] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const signer = await getSigner();
        const contract = new ethers.Contract(
          BAYC_ADDRESS,
          FakeBAYC_ABI,
          signer
        );

        // tokenURI throws if token does not exist
        const uri = await contract.tokenURI(tokenId);

        const response = await fetch(uri);
        if (!response.ok) {
          throw new Error("Metadata not found");
        }

        const json = await response.json();
        setMetadata(json);
      } catch (err) {
        console.error(err);
        setError("This token does not exist.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [tokenId]);

  if (loading) {
    return <p style={{ color: "white" }}>Loading token...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ color: "white", padding: "24px" }}>
      <h1>Fake BAYC — Token #{tokenId}</h1>

      {metadata.image && (
        <img
          src={metadata.image}
          alt={`BAYC #${tokenId}`}
          style={{ width: "300px", marginBottom: "16px" }}
        />
      )}

      <p><strong>Name:</strong> {metadata.name}</p>
      <p><strong>Description:</strong> {metadata.description}</p>

      <h3>Attributes</h3>
      <ul>
        {metadata.attributes?.map((attr, index) => (
          <li key={index}>
            {attr.trait_type}: {attr.value}
          </li>
        ))}
      </ul>
    </div>
  );
}