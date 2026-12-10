import { pageMetadata } from '@/lib/seo';

export const metadata = {
  ...pageMetadata({
    title: 'Tulas International School | The Modern Gurukul, Dehradun',
    description: 'Tulas International School: a co-ed CBSE boarding school for Classes IV to XII in Selaqui, Dehradun, where traditional values meet modern learning.',
    path: '/home-new/',
  }),
  robots: { index: false },
};

export default function Layout({ children }) {
  return children;
}
