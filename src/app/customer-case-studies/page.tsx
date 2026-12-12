import type { Metadata } from 'next';

import { SectionDivider } from '@/components/layout/SectionDivider';
import { StatCards } from '@/components/reusable/StatCards';
import { getCaseStudyPage } from '@/lib/content/caseStudies';
import { CaseStudiesHero } from './CaseStudiesHero';
import { IndependentHotels } from './IndependentHotels';
import { GovernmentPartners } from './GovernmentPartners';
import { CustomerStories } from './CustomerStories';
import { RESULT_STATS } from './data';
import { CtaBanner } from '@/components/reusable/CtaBanner';

export const metadata: Metadata = {
  title: 'Customer Case Studies | Booking Jini',
  description:
    'From independent hotels to state tourism boards, 9,300+ properties use Bookingjini to win more direct bookings and pay less commission.',
};

export default async function CustomerCaseStudiesPage() {
  // Page 1 of the stories; later pages live at /customer-case-studies/page/N
  const stories = await getCaseStudyPage(1);

  return (
    <main className='w-full'>
      <CaseStudiesHero />
      <SectionDivider />
      <StatCards stats={RESULT_STATS} />
      <SectionDivider />
      <IndependentHotels />
      <SectionDivider />
      <GovernmentPartners />
      {stories.items.length > 0 && (
        <>
          <SectionDivider />
          <CustomerStories data={stories} />
        </>
      )}
      <SectionDivider />
      <CtaBanner
        variant='dark'
        title='Your hotel could be our next'
        accent='story.'
        description="In 20 minutes we'll show you real numbers for your hotel. No obligation."
        secondary={{ text: 'Talk to our team', href: '/contact' }}
      />
    </main>
  );
}
