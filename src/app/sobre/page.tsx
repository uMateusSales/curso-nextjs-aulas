import Width from "@/components/width";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre",
};

export default function sobrePage() {
  return (
    <main>
      <h1>Sobre</h1>
      <Width />
    </main>
  );
}
