import ERC721Collection from "../components/ERC721Collection";
import artifact from "../contracts/FakeBAYC.json";

export default function FakeBAYC() {
  return (
    <ERC721Collection
      title="Fake BAYC"
      address="0x1dA89342716B14602664626CD3482b47D5C2005E"
      abi={artifact.abi}
    />
  );
}