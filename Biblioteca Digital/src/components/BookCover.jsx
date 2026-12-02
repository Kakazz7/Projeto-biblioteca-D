export default function BookCover({ titulo }) {
  return (
    <div className="flex h-64 w-full items-center justify-center bg-slate-200">
      <div className="flex h-48 w-32 flex-col items-center justify-center bg-slate-800 p-4 text-center text-white shadow-lg">
        <span className="text-xs uppercase tracking-widest text-slate-300">
          Biblioteca Digital
        </span>

        <h3 className="mt-5 text-lg font-semibold">
          {titulo}
        </h3>
      </div>
    </div>
  );
}