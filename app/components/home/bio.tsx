import { getTranslations } from "next-intl/server";
import Image from "next/image";

export default async function Bio() {
     const t = await getTranslations('HomePage');
    return (
        <div className="flex min-h-[calc(100vh-75px)]  flex-col items-center justify-center bg-[#101429] gap-7">
      <div className="banner border-2 border-primary rounded-full px-8 py-2 bg-[#101945] flex items-center gap-4"><p className="text-primary">&#9679;</p><p className="text-primary">{t('projects')}</p></div>
      <h1 className="text-9xl font-extrabold mb-4">Andika Hiro</h1>
      <p className="text-4xl text-[#bec2ca]">{t('jobdesc1')} <span className="text-white font-bold">{t('jobdesc2')}</span></p>
      <p className="text-xl text-[#bec2ca] w-[40%] text-center">{t.rich('responsibility', {
        white: (chunks) => <span className="text-white font-bold">{chunks}</span>
      })}</p>
      <div className="button-group flex gap-4">
      <button className="bg-[#1337ec] w-[12.7rem] h-[3.5rem] flex items-center justify-center gap-4 rounded-[1rem] hover:bg-[#1337ec]/80 transition-colors hover:cursor-pointer">
        <p className="text-white font-bold text-[0.8rem]">{t('personalProjects')}</p>
        <Image src="/arrow-r.svg" width={20} height={20} alt="arrow" />
      </button>
      <button className="border-2 border-[#252836] w-[12.7rem] h-[3.5rem] flex items-center justify-center gap-4 rounded-[1rem] hover:border-[#1337ec]/80 transition-colors hover:cursor-pointer">
        <p className="text-white font-bold text-[0.8rem]">{t('resume')}</p>
        <Image src="/download.svg" width={20} height={20} alt="arrow" />
      </button>
      </div>
      <div className="flex gap-4 mt-4">
        <div className="flex items-center gap-2">
          <Image src="/reactjs-icon.svg" width={20} height={20} alt="github" />
          <p className="text-white font-bold text-[0.8rem]">React.js</p>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/nestjs-icon.svg" width={20} height={20} alt="nest" />
          <p className="text-white font-bold text-[0.8rem]">Nest.js</p>
        </div>
        <div className="flex items-center gap-2">
          <Image src="/database-icon.png"  width={20} height={20} alt="mysql" />
          <p className="text-white font-bold text-[0.8rem]">My SQL</p>
        </div>
      </div>
    </div>
    );
}