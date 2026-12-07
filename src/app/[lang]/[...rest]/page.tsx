import { notFound } from "next/navigation";
/** Any unknown path under /en or /id renders the localized 404 inside the proper layout. */
export default function CatchAll() { notFound(); }
