import "./Bugulma.css";

import BugulmaHero from "../../components/bugulma/BugulmaHero";
import BugulmaAbout from "../../components/bugulma/BugulmaAbout";
import BugulmaRole from "../../components/bugulma/BugulmaRole";
import BugulmaBase from "../../components/bugulma/BugulmaBase";
import BugulmaLimited from "../../components/bugulma/BugulmaLimited";
import BugulmaPremium from "../../components/bugulma/BugulmaPremium";
import BugulmaMarketing from "../../components/bugulma/BugulmaMarketing";
import BugulmaResults from "../../components/bugulma/BugulmaResults";

export default function Bugulma() {
  return (
    <main className="bugulma-page">

      <BugulmaHero />

      <BugulmaAbout />

      <BugulmaRole />

      <BugulmaBase />

      <BugulmaLimited />

      <BugulmaPremium />

      <BugulmaResults  />

      <BugulmaMarketing />

    </main>
  );
}