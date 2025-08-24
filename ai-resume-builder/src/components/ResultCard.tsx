type Props = {
  title: string;
  content: string;
};

export default function ResultCard({ title, content }: Props) {
  return (
    <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      <pre className="mt-2 whitespace-pre-wrap text-sm text-gray-800">{content}</pre>
    </section>
  );
}
