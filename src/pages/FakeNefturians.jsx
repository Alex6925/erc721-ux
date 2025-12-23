import ERC721Collection from "../components/ERC721Collection";
import artifact from "../contracts/FakeNefturians.json";

export default function FakeNefturians() {
  return (
    <ERC721Collection
      title="Fake Nefturians"
      address="0x9bAADf70BD9369F54901CF3Ee1b3c63b60F4F0ED"
      abi={artifact.abi}
    />
  );
}