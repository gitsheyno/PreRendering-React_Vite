import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App";

export function render(url: string) {
  const pathname = new URL(url, "https://example.com").pathname;

  const html = renderToString(
    <StaticRouter location={pathname}>
      <App />
    </StaticRouter>
  );

  return { html };
}
