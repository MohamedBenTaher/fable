"use client";

import { useEffect } from "react";
import { env } from "@/env";

interface PaddleEvent {
  name: string;
  data?: Record<string, unknown>;
}

interface PaddleSDK {
  Environment: {
    set: (environment: string) => Promise<void>;
  };
  Initialize: (config: {
    token: string;
    eventCallback: (data: PaddleEvent) => void;
  }) => Promise<void>;
  Checkout: {
    open: (options: Record<string, unknown>) => Promise<void>;
  };
}

declare global {
  interface Window {
    Paddle: PaddleSDK;
  }
}

function getPaddleToken(): string | undefined {
  return env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || env.NEXT_PUBLIC_PADDLE_VENDOR_ID;
}

export function PaddleProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const token = getPaddleToken();
    if (!token || window.Paddle) {
      return;
    }

    const loadPaddle = async () => {
      try {
        const script = document.createElement("script");
        script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
        script.async = true;
        script.defer = true;

        const scriptLoadPromise = new Promise((resolve, reject) => {
          script.onload = () => {
            resolve(true);
          };

          script.onerror = (error) => {
            reject(error);
          };
        });

        document.head.appendChild(script);
        await scriptLoadPromise;

        if (window.Paddle) {
          try {
            await window.Paddle.Environment.set(
              env.NEXT_PUBLIC_PADDLE_ENVIRONMENT
            );

            await window.Paddle.Initialize({
              token,
              eventCallback: (data: PaddleEvent) => {
                console.log("Paddle event:", data);
              },
            });
          } catch (error) {
            console.error("Failed to initialize Paddle:", error);
          }
        }
      } catch (error) {
        console.error("Error loading Paddle:", error);
      }
    };

    loadPaddle();

    return () => {
      const existingScripts = document.querySelectorAll(
        'script[src*="paddle"]'
      );
      existingScripts.forEach((script) => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, []);

  return <>{children}</>;
}
