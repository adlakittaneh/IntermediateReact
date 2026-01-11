import { useEffect } from "react";

export default function SearchFetch({ query }) {
  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api?q=${query}`, { signal: controller.signal });

    return () => controller.abort();
  }, [query]);

  return null;
}
