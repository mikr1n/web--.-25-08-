const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "short",
  timeStyle: "short",
});

export default function PostDate({ date }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}
