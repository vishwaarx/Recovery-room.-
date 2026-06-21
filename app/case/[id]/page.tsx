import { notFound } from "next/navigation";
import { TopBar, Footer } from "@/components/Chrome";
import { RecoveryDesk } from "@/components/desk/RecoveryDesk";
import { getCase, heroCase } from "@/lib/data";

export function generateStaticParams() {
  return [{ id: heroCase.id }];
}

export default async function CasePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = getCase(id);
  if (!data) notFound();

  return (
    <div className="min-h-screen">
      <TopBar />
      <RecoveryDesk data={data} />
      <Footer />
    </div>
  );
}
