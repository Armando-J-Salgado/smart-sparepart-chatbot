export interface Make {
    label: string,
    value: string
};


interface ApiCollection {
  url: string;
  count: number;
  pages: number;
  total: number;
  next: string;
  prev: string;
  first: string;
  last: string;
};


interface ApiMakeItem {
  id: number;
  name: string;
};

function isApiMakeItem(x: unknown): x is ApiMakeItem {
  return (
    typeof x === "object" &&
    x !== null &&
    "id" in x &&
    "name" in x &&
    typeof (x as { id: unknown }).id === "number" &&
    typeof (x as { name: unknown }).name === "string"
  );
}


interface ApiResponseMakes {
  collection: ApiCollection;
  data: ApiMakeItem[];
}

function isApiResponseMakes(x: unknown): x is ApiResponseMakes {
  if (typeof x !== "object" || x === null) return false;

  const obj = x as Record<string, unknown>;
  const collection = obj["collection"];
  const data = obj["data"];

  const isCollectionValid =
    typeof collection === "object" &&
    collection !== null &&
    ["url", "count", "pages", "total", "next", "prev", "first", "last"].every(
      (k) => k in (collection as Record<string, unknown>)
    ) &&
    typeof (collection as { url: unknown }).url === "string" &&
    typeof (collection as { count: unknown }).count === "number" &&
    typeof (collection as { pages: unknown }).pages === "number" &&
    typeof (collection as { total: unknown }).total === "number" &&
    typeof (collection as { next: unknown }).next === "string" &&
    typeof (collection as { prev: unknown }).prev === "string" &&
    typeof (collection as { first: unknown }).first === "string" &&
    typeof (collection as { last: unknown }).last === "string";

  const isDataValid = Array.isArray(data) && data.every(isApiMakeItem);

  return isCollectionValid && isDataValid;
};


function normalizeToMakes(resp: ApiResponseMakes): Make[] {
  console.log("[fetchMakes] cliente: Data normalizandose");
  return resp.data.map((item) => ({
    value: String(item.id),
    label: item.name,
  }));
}

export async function fetchMakes(): Promise<Make[]> {
    console.log("[fecthMakes] cliente: Llamando a api/makes");

    try {
        const response = await fetch("api/makes", {
            headers: {Accept: "application/json"},
        });

        console.log("[fetchMakes] cliente: status", response.status);

        if (!response.ok) {
            const text = await response.text().catch(() => "");
            console.error("[fetchMakes cliente: Respuesta fallida]", response.status, text);
            return [];
        }
        
        const result:unknown = await response.json();

        if (!isApiResponseMakes(result)) {
            return [];
        }

        console.log("[fetchMakes] cliente: data recibida", result);
        
        return normalizeToMakes(result);
    } catch {
        console.error("[fetchMakes] cliente: Error al hacer fetch")
        return [];
    }
}