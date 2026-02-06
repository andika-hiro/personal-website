"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { ChangeEvent, useTransition } from "react";

export default function LanguageSwitcher() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function onSelectChange(event: ChangeEvent<HTMLSelectElement>) {
    const nextLocale = event.target.value;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  }

  return (
    <select
      defaultValue={locale}
      className="bg-transparent py-2 border-none outline-none text-gray-400 hover:text-white cursor-pointer"
      onChange={onSelectChange}
      disabled={isPending}
    >
      <option value="en" className="text-black">
        EN
      </option>
      <option value="id" className="text-black">
        ID
      </option>
    </select>
  );
}
