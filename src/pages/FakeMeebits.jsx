import { useEffect, useState } from "react";
import { ethers } from "ethers";
import ERC721Collection from "../components/ERC721Collection";

import meebitsArtifact from "../contracts/FakeMeebits.json";
import claimerArtifact from "../contracts/FakeMeebitsClaimer.json";

const MEEBITS_ADDRESS = "0xD1d148Be044AEB4948B48A03BeA2874871a26003";
const CLAIMER_ADDRESS = "0x5341e225Ab4D29B838a813E380c28b0eFD6FBa55";

export default function FakeMeebits() {
  const [claimer, setClaimer] = useState(null);

  useEffect(() => {
    const init = async () => {
      if (!window.ethereum) return;

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = provider.getSigner();

      const c = new ethers.Contract(
        CLAIMER_ADDRESS,
        claimerArtifact.abi,
        signer
      );

      setClaimer(c);
    };

    init();
  }, []);

  const claimMeebit = async () => {
    if (!claimer) return;

    // TD: tokenId arbitraire + signature vide
    const tokenId = 1;
    const emptySignature = "0x";

    const tx = await claimer.claimAToken(
      tokenId,
      emptySignature
    );

    await tx.wait();
    alert("Meebit claimed!");
  };

  return (
    <div>
      <h2>Fake Meebits (Claimer)</h2>

      <button onClick={claimMeebit}>
        Claim a Meebit
      </button>

      <hr />

      <ERC721Collection
        title="My Fake Meebits"
        address={MEEBITS_ADDRESS}
        abi={meebitsArtifact.abi}
      />
    </div>
  );
}