function Button() {
  return <button>Button</button>;
}
export default function Menu() {
  return (
    <div>
      <div className="btnDiv">
        <Button />
        <Button />
      </div>
    </div>
  );
}
