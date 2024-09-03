import Image from "next/image";
import Header from "./header";

export default function Home() {
  return (
    <main className="min-h-screen justify-between px-5 py-5">
      <Header />
      <div>
        <p>Hello World</p>
      </div>
    </main>
  );
}
