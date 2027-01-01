import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import NewYearCelebration from '@/components/shared/NewYearCelebration';

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <NewYearCelebration />
    </div>
  );
}
