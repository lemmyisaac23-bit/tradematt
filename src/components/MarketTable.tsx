import { useEffect, useId, useRef } from "react";

const SCRIPT_SRC = "https://s3.tradingview.com/tv.js";
const SCRIPT_ID = "tradingview-tv-js";

type TVWidgetConfig = {
  autosize?: boolean;
  symbol: string;
  interval?: string;
  timezone?: string;
  theme?: string;
  style?: string;
  locale?: string;
  enable_publishing?: boolean;
  allow_symbol_change?: boolean;
  container_id: string;
};

declare global {
  interface Window {
    TradingView?: {
      widget: new (config: TVWidgetConfig) => unknown;
    };
  }
}

function loadTradingViewScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.TradingView) {
      resolve();
      return;
    }
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (script) {
      const onLoad = () => resolve();
      script.addEventListener("load", onLoad, { once: true });
      script.addEventListener("error", () => reject(new Error("TradingView script failed")), { once: true });
      return;
    }
    script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("TradingView script failed"));
    document.body.appendChild(script);
  });
}

const MarketTable = ({ dark = false }: { dark?: boolean }) => {
  const containerId = `tradingview_${useId().replace(/:/g, "")}`;
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    const container = document.getElementById(containerId);
    if (!container) return;

    let cancelled = false;

    loadTradingViewScript()
      .then(() => {
        if (cancelled || !mountedRef.current || !window.TradingView) return;
        container.innerHTML = "";
        new window.TradingView.widget({
          autosize: true,
          symbol: "NASDAQ:AAPL",
          interval: "D",
          timezone: "Etc/UTC",
          theme: dark ? "dark" : "light",
          style: "1",
          locale: "en",
          enable_publishing: false,
          allow_symbol_change: true,
          container_id: containerId,
        });
      })
      .catch(() => {
        container.innerHTML =
          '<p class="p-6 text-center text-sm text-muted-foreground">Unable to load chart. Please try again later.</p>';
      });

    return () => {
      cancelled = true;
      mountedRef.current = false;
      container.innerHTML = "";
    };
  }, [containerId, dark]);

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="border border-border rounded-xl overflow-hidden shadow-sm bg-card">
          <div className="h-[560px] min-h-[360px] w-full" id={containerId} />
        </div>
        <p className="text-right text-xs text-muted-foreground mt-3">
          <a
            href="https://www.tradingview.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            Charting by TradingView
          </a>
        </p>
      </div>
    </section>
  );
};

export default MarketTable;
