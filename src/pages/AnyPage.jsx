// ... existing code ...
import { useNavigate } from "react-router-dom";

export default function AnyPage() {
  const navigate = useNavigate();
  return (
    <>
      {/* Page toolbar with Back action */}
      <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
      {/* ... existing content ... */}
    </>
  );
}
// ... existing code ...