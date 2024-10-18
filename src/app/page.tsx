'use client'

import Link from "next/link";
import { Trans, useTranslation } from "react-i18next";
import './i18n.js';
import LanguageSelector from './components/language-selector.jsx'
export default function Page() {
    const { t } = useTranslation();
    // const { line1, line2 } = t("description", {
    //     NextVersion: 'NEXTJS14'
    // })
    const { line1, line2 } = t("description")
    return <>
        {/* <h1>WELCOME TO HOME PAGE</h1>
        <h3>There are Pages you can visit:</h3>
        <h2 style={{ display: 'grid' }}>
            <Link href='/about'>About</Link>
            <Link href='/profile'>Profile</Link>
            <Link href='/forgot-password'>Forgot Password</Link>
            <Link href='/docs'>Catch all Segments</Link>
            <Link href='/product'>Products</Link>
        </h2> */}
        <div style={{ display: "flex", flexDirection: 'column' }}>
            <h1>
                <LanguageSelector />
                {t("greeting")}</h1>
            <span>
                <Trans
                    // i18nKey={'description.line1'}
                    i18nKey={line1}
                    values={{
                        NextVersion: 'NEXTJS14'
                    }}
                    components={{ 1: <b /> }} />
            </span>
            {/* <p>{line1}</p> */}
            <span>{line2}</span>
        </div>
    </>
}