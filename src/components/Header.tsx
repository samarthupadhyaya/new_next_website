import Link from "next/link";

 function Header() {
  return (
    <header style={{ padding: "10px", background: "red"}}>
      <nav>
        <Link href="/">Home</Link> |{" "}
        <Link href="/about">About</Link> |{" "}
        <Link href="/contact">Contact</Link> |{" "}
        <Link href="/samplefile/xyz">xyz</Link>
      </nav>
    </header>
  );
}

export default Header;