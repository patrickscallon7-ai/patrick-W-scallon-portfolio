import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap page-top grid min-h-[60dvh] content-center gap-6">
      <p className="eyebrow">404</p>
      <h1 className="display-md">This page is not here.</h1>
      <p className="lede">The link may be out of date. You can start again from the home page.</p>
      <div className="btn-row mt-0">
        <Link className="btn btn-solid" href="/">Back to home</Link>
      </div>
    </main>
  );
}
