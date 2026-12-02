import { AuthedHeader } from '@/components/layout/AuthedHeader';
import { Footer } from '@/components/layout/Footer';

export default function DelegueurLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <AuthedHeader role="delegueur" />
      <main className="page-container flex-1 py-14">{children}</main>
      <Footer />
    </div>
  );
}
