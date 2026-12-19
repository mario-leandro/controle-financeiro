
let refreshPromise: Promise<boolean> | null = null;

export async function sendRequest(
  payload: object = {},
  method: string = "POST",
  path: string = "",
  retry: boolean = true
) {
  method = method.toUpperCase();
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL não está configurada.");
  }

  const response = await fetch(
    `${apiUrl}${path}`,
    {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: ["GET", "HEAD"].includes(method)
        ? undefined
        : JSON.stringify(payload),
    }
  );

  const result = await response.json();

  const excludedPaths = [
    "/auth/login",
    "/auth/register",
    "/auth/refresh",
    "/auth/logout",
  ];

  if (
    response.status === 401 &&
    retry &&
    !excludedPaths.includes(path)
  ) {
    const refreshed = await refreshAccessToken();

    if (refreshed) {
      return sendRequest(payload, method, path, false);
    }
  }

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || result.error || `Erro na requisição (${response.status})`,
    );
  }

  return result;
}

async function refreshAccessToken(): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = sendRequest(
      {},
      "POST",
      "/auth/refresh",
      false
    )
      .then((response) => response.success === true)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}
