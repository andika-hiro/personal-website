'use client';

import { Link, usePathname } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";
import Image from 'next/image'

export function Navbar() {
  const t = useTranslations('Navbar');
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="py-4 bg-blackBlue border-b-[1px] border-[#252836]">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <Image src="/code.svg" width={40}
      height={40}
      alt="code"/>
          <Link href="/" className="font-bold text-xl text-white space-x-0.5">
            Andika Hiro
          </Link>
        </div>
       

        <div className="flex gap-8 items-center">
            <Link href="/" className={`${isActive('/') ? 'text-white' : 'text-gray-600'} hover:text-white transition-colors`}>
            {t('home')}
          </Link>
           <Link href="/about" className={`${isActive('/about') ? 'text-white' : 'text-gray-600'} hover:text-white transition-colors`}>
            {t('about')}
          </Link>
          <Link href="/stack" className={`${isActive('/stack') ? 'text-white' : 'text-gray-600'} hover:text-white transition-colors`}>
            {t('stack')}
          </Link>
            <Link href="/projects" className={`${isActive('/projects') ? 'text-white' : 'text-gray-600'} hover:text-white transition-colors`}>
            {t('projects')}
          </Link>
          <Link href="/contact" className={`${isActive('/contact') ? 'text-white' : 'text-gray-600'} hover:text-white transition-colors`}>
            {t('contact')}
          </Link>          
          <Button>{t('resume')}</Button>
          <LanguageSwitcher />
        </div>

      </div>
    </nav>
  );
}