import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: "10rem" }}>
      <div className="wrap" style={{ textAlign: "center" }}>
        <p className="eyebrow" style={{ justifyContent: "center" }}>
          404
        </p>
        <h1>
          Nothing on
          <br />
          <span className="italic">this part of the grill.</span>
        </h1>
        <p className="lede" style={{ margin: "1.5rem auto 2rem" }}>
          The page you were looking for has been taken off the menu.
        </p>
        <div className="hero__actions" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn--solid">
            Back to the start
          </Link>
          <Link href="/menu" className="btn btn--ghost">
            See the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
