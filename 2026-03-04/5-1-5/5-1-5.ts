const canvas = document.getElementById("myCanvas") as HTMLCanvasElement;
const ctx = canvas.getContext("2d");

interface Post {
  id: number;
  title: string;
  body: string;
}
const response = await fetch("/api/posts");
const data = (await response.json()) as Post[];

function handleInput(e: Event) {
  const target = e.target as HTMLInputElement;
  console.log(target.value);
}

const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
} as const;

type Route = (typeof ROUTES)[keyof typeof ROUTES];
