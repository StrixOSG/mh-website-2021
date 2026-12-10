import '../styles/styles.css';
import Head from 'next/head';
import type { AppProps } from 'next/app';

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <div>
            <Head>
                <title>Matthew Hamilton</title>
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