import Header from "../../components/Header/Header";

import SojuHero from "../../components/soju/SojuHero";
import SojuRole from "../../components/soju/SojuRole";
import SojuClassic from "../../components/soju/SojuClassic";
import SojuDesserts from "../../components/soju/SojuDesserts";
import SojuSparkling from "../../components/soju/SojuSparkling";
import SojuResults from "../../components/soju/SojuResults";
import SojuMarketing from "../../components/soju/SojuMarketing";

export default function Soju() {
  return (
    <>
      <Header />

      <main>

        <SojuHero />

        <SojuRole />

        <SojuClassic />

        <SojuDesserts />

        <SojuSparkling />

        <SojuResults />

        <SojuMarketing />

      </main>
    </>
  );
}