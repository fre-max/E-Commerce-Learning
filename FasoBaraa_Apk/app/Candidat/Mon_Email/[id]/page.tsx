import { EmailPreview } from "./_Component/Email_Frame";
import EmailPageClient from "./EmailPageClient";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <EmailPageClient>
      {id && (
        <EmailPreview id={id} />
      )}
    </EmailPageClient>
  );
}
