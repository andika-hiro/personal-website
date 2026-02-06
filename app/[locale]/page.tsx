import { getTranslations } from "next-intl/server";
import Bio from "../components/home/bio";

export default async function Home() {
  const t = await getTranslations('HomePage');

  return (
    <div>
     {Bio()}
    </div>
  );
}
