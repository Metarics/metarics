import type { APIRoute } from "astro";
import { verifyFirebaseIdToken } from "../../../firebase/verify";

export const prerender = false;

export const GET: APIRoute = async ({ request, cookies, redirect }) => {
  /* Get token from request headers */
  const idToken = request.headers.get("Authorization")?.split("Bearer ")[1];
  if (!idToken) {
    return new Response(
      "No token found",
      { status: 401 }
    );
  }

  /* Verify id token */
  const decoded = await verifyFirebaseIdToken(idToken);
  if (!decoded) {
    return new Response(
      "Invalid token",
      { status: 401 }
    );
  }

  /* Store the verified ID token as the session credential */
  const maxAge = Math.max(0, (decoded.exp ?? 0) - Math.floor(Date.now() / 1000));
  cookies.set("session", idToken, {
    path: "/",
    httpOnly: true,
    secure: import.meta.env.PROD,
    sameSite: "lax",
    maxAge,
  });
  cookies.set("logged_in", "1", {
    path: "/",
    secure: import.meta.env.PROD,
    sameSite: "lax",
    maxAge,
  });

  return redirect("/dashboard");
};
