const names = ["SORAIA", "DANIEL", "GABRIEL", "LORENA", "DEREK"];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
