export default function PageHeader({ title, subtitle }) {
  return (
    <div className="space-y-3 text-center">
      <p className="text-sm font-medium tracking-widest text-yellow-400">
        SHAWARMA MALL
      </p>
      <h1 className="text-3xl font-extrabold md:text-5xl">{title}</h1>
      {subtitle ? (
        <p className="mx-auto max-w-xl text-sm text-neutral-300 md:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
  
}