import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container">
      <header className="article-head">
        <p className="crumb">404</p>
        <h1>That page does not exist.</h1>
        <p className="lede">
          It may have moved when this site was rebuilt. <Link className="link" href="/">Go to the home page</Link>.
        </p>
      </header>
    </div>
  );
}
