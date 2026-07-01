import "./App.css";

function App() {
  const pizzas = [
    {
      nome: "Margherita",
      descricao: "Molho de tomate, mussarela e manjericão.",
      preco: "R$ 45,90",
      imagem: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
      nome: "Calabresa",
      descricao: "Calabresa, cebola e mussarela.",
      preco: "R$ 49,90",
      imagem: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
    },
    {
      nome: "Portuguesa",
      descricao: "Presunto, ovos, cebola e ervilha.",
      preco: "R$ 52,90",
      imagem: "https://images.unsplash.com/photo-1548365328-9f547fb0953b?w=500"
    }
  ];

  return (
    <div>
      <header>
        <h1>🍕 Bella Pizza</h1>
        <nav>
          <a href="#inicio">Início</a>
          <a href="#cardapio">Cardápio</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <h2>A Melhor Pizza da Cidade!</h2>
        <p>Ingredientes frescos e muito sabor.</p>
        <button>Peça Agora</button>
      </section>

      <section id="cardapio">
        <h2>Nosso Cardápio</h2>

        <div className="cards">
          {pizzas.map((pizza) => (
            <div className="card" key={pizza.nome}>
              <img src={pizza.imagem} alt={pizza.nome} />
              <h3>{pizza.nome}</h3>
              <p>{pizza.descricao}</p>
              <h4>{pizza.preco}</h4>
              <button>Adicionar</button>
            </div>
          ))}
        </div>
      </section>

      <section className="contato" id="contato">
        <h2>Contato</h2>
        <p>📍 Rua das Pizzas, 123</p>
        <p>📞 (11) 99999-9999</p>
        <p>✉️ contato@bellapizza.com</p>
      </section>

      <footer>
        © 2026 Bella Pizza - Todos os direitos reservados.
      </footer>
    </div>
  );
}

export default App;