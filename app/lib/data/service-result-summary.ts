export function formatServiceResultSummary(
  resultCount: number,
  totalCount: number
): string {
  const serviceLabel =
    totalCount === 1 ? "service" : "services";

  if (resultCount === totalCount) {
    return `${totalCount} ${serviceLabel}`;
  }

  return `Showing ${resultCount} of ${totalCount} ${serviceLabel}`;
}