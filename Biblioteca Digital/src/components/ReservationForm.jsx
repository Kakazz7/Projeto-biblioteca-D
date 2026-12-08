
import { useState } from "react";
import { emit } from "../lib/eventBus";

function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const emailLimpo = email.trim();
    const arroba = emailLimpo.indexOf("@");

    if (
      !emailLimpo ||
      arroba <= 0 ||
      emailLimpo.indexOf(".", arroba) <= arroba + 1 ||
      emailLimpo.endsWith(".")
    ) {
      setErro("Digite seu e-mail para continuar.");
      setSucesso("");
      return;
    }

    setErro("");
    setSucesso("Reserva registrada com sucesso!");
    setEmail("");

    emit({
      type: "Reserva enviada",
      message: `Reserva solicitada pelo e-mail ${emailLimpo}`,
      date: new Date().toLocaleTimeString(),
    });
  }

  return (
    <section className="my-10">
      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
        Reservar um livro
      </h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Seu e-mail
          </label>

          <input
            id="email"
            type="email"
            placeholder="exemplo@email.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setErro("");
              setSucesso("");
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
        </div>

        {erro && (
          <p className="text-sm text-red-500" role="alert">
            {erro}
          </p>
        )}

        {sucesso && (
          <p className="text-sm text-green-600" role="status">
            {sucesso}
          </p>
        )}

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Enviar reserva
        </button>
      </form>
    </section>
  );
}

export default ReservationForm;
