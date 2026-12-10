import type { Metadata } from "next";
import BasketScene from "./BasketScene";

export const metadata: Metadata = {
  title: "basket · Pineapple Inc",
  description: "Building the next prediction platform. Join the waitlist.",
};

export default function Basket() {
  return <BasketScene />;
}
