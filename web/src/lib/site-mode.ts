// Render always serves the repository demo, regardless of panel credentials.
export function repositoryOnly() {
  return process.env.RENDER === "true" ||
    (process.env.NODE_ENV === "production" && process.env.ENABLE_OWNER_PANEL !== "true");
}
