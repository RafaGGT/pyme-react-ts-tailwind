import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { clienteService } from "../api/clientes/clienteService";
import Navbar from "../components/Navbar";
import ClienteForm from "../components/ClienteForm";
import { parseApiError } from "../api/errorHandling";
import type { RegistrarClientePersonaDTO, RegistrarClienteEmpresaDTO } from "../types/cliente";

export default function NuevoClientePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  async function handleCreate(
    tipo: "PERSONA" | "EMPRESA",
    datos: RegistrarClientePersonaDTO | RegistrarClienteEmpresaDTO
  ) {
    setErrorMessage(undefined);
    setLoading(true);
    try {
      if (tipo === "PERSONA") {
        await clienteService.registrarPersona(datos as RegistrarClientePersonaDTO);
      } else {
        await clienteService.registrarEmpresa(datos as RegistrarClienteEmpresaDTO);
      }
      navigate("/clientes");
    } catch (err) {
      setErrorMessage(parseApiError(err).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-lvh w-full bg-gray-50">
      <Navbar />
      <main className="w-full px-6 py-8 max-w-2xl">
        <h1 className="text-xl font-bold text-gray-800 mb-6">Nuevo cliente</h1>
        <ClienteForm loading={loading} errorMessage={errorMessage} onSubmit={handleCreate} />
      </main>
    </div>
  );
}