const block = "rounded-md bg-olive-mist animate-[pulse-soft_1.4s_ease-in-out_infinite]";

export default function Loading() {
  return (
    <div className="shell py-9" role="status">
      <span className="sr-only">جارٍ تحميل المواهب</span>
      <div className={`h-8 w-2/3 max-w-sm ${block}`} />
      <div className={`mt-3 h-5 w-full max-w-xl ${block}`} />
      <div className={`mt-6 h-32 ${block}`} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 nav:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className={`h-40 ${block}`} />)}
      </div>
    </div>
  );
}
