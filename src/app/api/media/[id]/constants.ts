export const constants = {
  headers: {
    request: ["if-modified-since", "if-none-match"],
    response: [
      "cache-control",
      "content-length",
      "content-type",
      "etag",
      "last-modified",
    ],
  },
} as const;
