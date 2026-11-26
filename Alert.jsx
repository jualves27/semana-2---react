function Alert({ children, variant = "success" }) {
  const styles = {
    success: "bg-green-100 text-green-800 border-green-400",
    error: "bg-red-100 text-red-800 border-red-400",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-400",
  };

  const messages = {
    success: "Sucesso!",
    error: "Erro!",
    warning: "Atenção!",
  };

  return (
    <div
      className={`border-l-4 p-4 rounded-lg ${styles[variant] || styles.success}`}
      role="alert"
    >
      <strong className="block font-bold mb-1">
        {messages[variant] || messages.success}
      </strong>
      <p>{children}</p>
    </div>
  );
}

export default Alert;
