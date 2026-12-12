import '../styles/styles.css';
import Head from 'next/head';
import type { AppProps } from 'next/app';

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <div>
            <Head>
                <title>Matthew Hamilton | Full-Stack Developer &amp; UI/UX Designer</title>
                <meta
                    name="description"
                    content="6+ years building and shipping web and mobile products end-to-end, including memoryKPR (10,000+ users) and MyLifeCatcher."
                />
                <meta property="og:title" content="Matthew Hamilton | Full-Stack Developer & UI/UX Designer" />
                <meta
                    property="og:description"
                    content="Full-stack software and UI/UX work across web, iOS, and Android. Case studies for memoryKPR and MyLifeCatcher."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://matthewhamilton.ca/" />
                <meta property="og:site_name" content="Matthew Hamilton" />
                <meta property="og:image" content="https://matthewhamilton.ca/og-work.png" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content="Matthew Hamilton, Full-Stack Developer and UI/UX Designer Portfolio" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Matthew Hamilton | Full-Stack Developer & UI/UX Designer" />
                <meta
                    name="twitter:description"
                    content="Full-stack software and UI/UX work across web, iOS, and Android."
                />
                <meta name="twitter:image" content="https://matthewhamilton.ca/og-work.png" />
                <link href="https://fonts.googleapis.com/css2?family=Outfit&display=swap" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css2?family=Bree+Serif&display=swap" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css2?family=Baloo+Tamma+2&display=swap" rel="stylesheet" />
            </Head>
            <Component {...pageProps} />
            <style global jsx>{`
            html,
            body,
            body > div:first-child,
            div#__next,
            div#__next > div {
                height: 100%;
            }
            `}
            </style>
        </div>
    );
}
