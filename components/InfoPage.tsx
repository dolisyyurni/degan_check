import Container from "@/components/Container";

export default function InfoPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-[55vh] bg-gray-50 py-10 md:py-16">
      <Container>
        <div className="mx-auto max-w-3xl rounded-xl border bg-white p-6 shadow-sm md:p-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-shop_light_green">Degan Check</p>
          <h1 className="text-3xl font-bold text-shop_dark_green">{title}</h1>
          <p className="mt-3 leading-7 text-gray-600">{description}</p>
          <div className="mt-8 space-y-7 text-gray-700">{children}</div>
        </div>
      </Container>
    </main>
  );
}
