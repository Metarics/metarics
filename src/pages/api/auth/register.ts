import type { APIRoute } from "astro";
import { verifyFirebaseIdToken } from "../../../firebase/verify";

export const prerender = false;

export const POST: APIRoute = async ({ request, redirect }) => {
  const idToken = request.headers.get("Authorization")?.split("Bearer ")[1];
  if (!idToken) {
    return new Response(
      "No token found",
      { status: 401 }
    );
  }

  const decoded = await verifyFirebaseIdToken(idToken);
  if (!decoded) {
    return new Response(
      "Invalid token",
      { status: 401 }
    );
  }

  return redirect("/");
};
