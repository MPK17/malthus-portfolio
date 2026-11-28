import Portfolio from '@/components/Portfolio';
import { notFound } from 'next/navigation';
export function generateStaticParams(){ return [{locale:'fr'},{locale:'en'}]; }
export default async function LocalePage({params}:{params:Promise<{locale:string}>}) { const {locale}=await params; if(locale!=='fr'&&locale!=='en') notFound(); return <Portfolio locale={locale}/>; }
