
import { useState } from "react";
import Envelope from "./components/Envelope";
import MusicPlayer from "./components/MusicPlayer";
import MainInvitation from "./components/MainInvitation";

function App() {
  const [showInvitation, setShowInvitation] = useState(false);

  return (
    <>
      {showInvitation ? (
  <>
    <MainInvitation />
    <MusicPlayer />
  </>
) : (
  <Envelope onOpen={() => setShowInvitation(true)} />
)}
    </>
  );
}

export default App;
