import PageHeading from "../components/layout/PageHeading.jsx";
import PracticeStats from "../components/overview/PracticeStats.jsx";
import ApiExplorer from "../components/api/ApiExplorer.jsx";

export default function ApiExplorerPage() {
  return (
    <>
      <PageHeading title="API explorer" description="Explore testable controls and scenarios in the API explorer." />
      <PracticeStats />
      <ApiExplorer />
    </>
  );
}
