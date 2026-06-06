/** ISO 날짜 문자열을 한국어 날짜·시간 형식으로 변환합니다. */
export function formatDateTime(isoDateTime: string) {
  return new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDateTime));
}
