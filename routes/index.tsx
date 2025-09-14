import { define } from "../utils.ts";
import ComponentWithMotion from "../islands/ComponentWithMotion.tsx";

export default define.page(function Home() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <ComponentWithMotion />
    </div>
  );
});
