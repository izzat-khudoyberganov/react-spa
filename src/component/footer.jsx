function Footer() {
  const num = 10;
  function onAlert() {
    alert('Tets')
  }
  return (
    <footer>
      <h2>Footer component {num}</h2>
      <button onClick={onAlert}>Click</button>
    </footer>
  );
}

export default Footer;
