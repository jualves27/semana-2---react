import Button from "./components/Button";
import Badge from "./components/Badge";
import Input from "./components/Input";
import Card from "./components/Card";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-700 mb-3">
          Biblioteca UI
        </h1>

        <p className="text-gray-600">
          Componentes reutilizáveis com React e Tailwind CSS
        </p>
      </header>

      <main className="max-w-5xl mx-auto space-y-8">

        {/* BUTTON */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Button</h2>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="success">Success</Button>
          </div>
        </section>

        {/* BADGE */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Badge</h2>

          <div className="flex flex-wrap gap-3">
            <Badge variant="success">Ativo</Badge>
            <Badge variant="error">Erro</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="info">Informação</Badge>
          </div>
        </section>

        {/* INPUT */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Input</h2>

          <div className="max-w-md space-y-4">
            <Input
              label="Nome completo"
              placeholder="Digite seu nome"
            />

            <Input
              label="E-mail"
              placeholder="Digite seu e-mail"
              type="email"
            />

            <Input
              label="Senha"
              placeholder="Digite sua senha"
              type="password"
            />
          </div>
        </section>

        {/* CARD */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Card</h2>

          <Card
            title="Minha Biblioteca UI"
            description="Um exemplo de componente Card reutilizável."
          >
            <Badge variant="success">Projeto ativo</Badge>
            <div className="mt-4">
              <Button variant="primary">
                Conhecer projeto
              </Button>
            </div>
          </Card>
        </section>

        {/* ALERT */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">Alert</h2>

          <div className="space-y-3">
            <Alert variant="success">
              Operação realizada com sucesso!
            </Alert>

            <Alert variant="error">
              Ocorreu um erro ao realizar a operação.
            </Alert>

            <Alert variant="warning">
              Atenção! Verifique as informações antes de continuar.
            </Alert>
          </div>
        </section>

      </main>

      <footer className="text-center mt-12 text-gray-500 text-sm">
        Biblioteca UI | Desenvolvido com React e Tailwind CSS
      </footer>

    </div>
  );
}

export default App;
