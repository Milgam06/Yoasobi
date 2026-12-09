export const getYoasobiFinishedTime = ({
  yoasobiDate,
  duration,
}: {
  yoasobiDate: string;
  duration: number;
}): number => {
  const finishedTime = Date.parse(yoasobiDate) + duration * 60_000;
  return finishedTime;
};
