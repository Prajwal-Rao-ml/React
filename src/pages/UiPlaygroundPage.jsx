import PageHeading from "../components/layout/PageHeading.jsx";
import PracticeStats from "../components/overview/PracticeStats.jsx";
import TeamDirectory from "../components/team/TeamDirectory.jsx";

export default function UiPlaygroundPage({ onNotify }) {
  return (
    <>
      <PageHeading title="UI playground" description="Practice form, search, table, and interaction automation." />
      <PracticeStats />
      <TeamDirectory onNotify={onNotify} />
    </>
  );
}
