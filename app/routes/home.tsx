import type { Route } from "./+types/home";
import Photos from "~/Photos/Photos";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Gaston's First Remix Project" },
    { name: "description", content: "Bienvenido a mi primer proyecto con Remix" },
  ];
}

export default function Home() {
  return(
    <>
    <Photos />
    </>
  ) 
}
