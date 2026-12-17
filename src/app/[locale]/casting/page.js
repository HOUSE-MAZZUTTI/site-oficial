import { Suspense } from 'react';
import Header from '@/app/components/Header';
import SiteFooter from '@/app/components/SiteFooter';
import CastingGallery from './CastingGallery';

export default function CastingPage() {
  return (
    <div className="bg-[#fafafa] text-black min-h-screen">
      <Header variant="dark" />
      <Suspense fallback={null}>
        <CastingGallery />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
