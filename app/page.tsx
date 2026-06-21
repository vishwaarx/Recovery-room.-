import { TopBar, Footer } from "@/components/Chrome";
import { Queue } from "@/components/Queue";
import { queue } from "@/lib/data";

export default function Page() {
  return (
    <div className="min-h-screen">
      <TopBar />
      <Queue items={queue} />
      <Footer />
    </div>
  );
}
