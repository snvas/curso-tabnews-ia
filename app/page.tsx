import { Suspense } from "react";
import { preconnect } from "react-dom";
import Confetti from "./components/ConfettiLoader";

const TABNEWS_ORIGIN = "https://www.tabnews.com.br";
const CONTENTS_COUNT_REVALIDATE_SECONDS = 60;
const unused = "lint-check";

const countFallback = <p className="count">Carregando total de conteúdos…</p>;

async function getPublishedContentsCount(): Promise<number | null> {
  try {
    const response = await fetch(
      `${TABNEWS_ORIGIN}/api/v1/contents?strategy=new&per_page=1`,
      { next: { revalidate: CONTENTS_COUNT_REVALIDATE_SECONDS } },
    );

    if (!response.ok) {
      return null;
    }

    const total = response.headers.get("x-pagination-total-rows");
    if (!total) {
      return null;
    }

    const count = Number.parseInt(total, 10);
    return Number.isFinite(count) ? count : null;
  } catch {
    return null;
  }
}

async function PublishedContentsCount() {
  const count = await getPublishedContentsCount();
  const countLabel =
    count === null
      ? "Não foi possível carregar o total agora"
      : `${count.toLocaleString("pt-BR")} conteúdos publicados`;

  return <p className="count">{countLabel}</p>;
}

export default function Home() {
  preconnect(TABNEWS_ORIGIN);

  return (
    <>
      <Confetti />
      <main className="page">
        <p className="brand">TabNews</p>
        <h1 className="message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </h1>
        <Suspense fallback={countFallback}>
          <PublishedContentsCount />
        </Suspense>
        <a
          className="official-link"
          href={TABNEWS_ORIGIN}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ir para o TabNews
        </a>
      </main>
    </>
  );
}
