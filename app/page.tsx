// client component that does not requier interactivity and isn't dependent on the browser are still rendered on the server the codes  are left over as server side prerendering
import Hello from "./Components/hello";

export default function Home() {
  console.log("What am I doing here? -- Server/Clinte");
  return (
    <>
    <h1 className="text-3xl">
      Welcome to Next.js
    </h1>
    <Hello/>
    </>
  );
}
