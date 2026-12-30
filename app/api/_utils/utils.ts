import { cookies } from "next/headers";
export function logErrorResponse(errorObj: unknown): void {
  const green = "\x1b[32m";
  const yellow = "\x1b[33m";
  const reset = "\x1b[0m";

  console.log(`${green}> ${yellow}Error Response Data:${reset}`);
  console.dir(errorObj, { depth: null, colors: true });
}

export async function getAuthHeader() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  return token ? { Authorization: `Bearer ${token}` } : {};
}
