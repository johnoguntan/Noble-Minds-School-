import EditorialSplit from "@/components/EditorialSplit";
import Leadership from "@/components/Leadership";

export default function ApproachPage() {
  return (
    <main style={{ position: "relative", zIndex: 1, overflowX: "hidden" }}>
      <EditorialSplit />
      <Leadership />
    </main>
  );
}
