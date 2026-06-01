interface Props {
  result: string;
}

export default function ResultCard({ result }: Props) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl mt-6 whitespace-pre-wrap">
      <h2 className="text-2xl font-bold mb-4">
        AI Feedback
      </h2>

      <p>{result}</p>
    </div>
  );
}