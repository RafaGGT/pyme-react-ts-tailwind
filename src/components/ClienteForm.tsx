import { useState, type FormEvent } from "react";
import type { RegistrarClientePersonaDTO, RegistrarClienteEmpresaDTO } from "../types/cliente";

type TipoForm = "PERSONA" | "EMPRESA";

interface ClienteFormProps {
  loading: boolean;
  errorMessage?: string;
  onSubmit: (
    tipo: TipoForm,
    datos: RegistrarClientePersonaDTO | RegistrarClienteEmpresaDTO
  ) => void;
  submitLabel?: string;
}

export default function ClienteForm({
  loading,
  errorMessage,
  onSubmit,
  submitLabel = "Registrar cliente",
}: ClienteFormProps) {
  const [tipo, setTipo] = useState<TipoForm>("PERSONA");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [razonSocial, setRazonSocial] = useState("");
  const [documentoIdentidad, setDocumentoIdentidad] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [notas, setNotas] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (tipo === "PERSONA") {
      onSubmit(tipo, { nombre, apellido, documentoIdentidad, email, telefono, direccion, notas });
    } else {
      onSubmit(tipo, { razonSocial, documentoIdentidad, email, telefono, direccion, notas });
    }
  }

  return (
    <>
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => setTipo("PERSONA")}
          className={`px-4 py-2 rounded text-sm font-semibold ${
            tipo === "PERSONA" ? "bg-cyan-700 text-white" : "bg-white border border-gray-300 text-gray-600"
          }`}
        >
          Persona
        </button>
        <button
          type="button"
          onClick={() => setTipo("EMPRESA")}
          className={`px-4 py-2 rounded text-sm font-semibold ${
            tipo === "EMPRESA" ? "bg-cyan-700 text-white" : "bg-white border border-gray-300 text-gray-600"
          }`}
        >
          Empresa
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow p-6 border border-gray-100 flex flex-col gap-4"
      >
        {tipo === "PERSONA" ? (
          <>
            <div>
              <label htmlFor="nombre" className="text-sm font-medium text-gray-700">Nombre</label>
              <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
            <div>
              <label htmlFor="apellido" className="text-sm font-medium text-gray-700">Apellido</label>
              <input id="apellido" value={apellido} onChange={(e) => setApellido(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
            </div>
          </>
        ) : (
          <div>
            <label htmlFor="razonSocial" className="text-sm font-medium text-gray-700">Razón social</label>
            <input id="razonSocial" value={razonSocial} onChange={(e) => setRazonSocial(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
          </div>
        )}

        <div>
          <label htmlFor="documentoIdentidad" className="text-sm font-medium text-gray-700">
            {tipo === "PERSONA" ? "Documento de identidad" : "RUT / NIT"}
          </label>
          <input id="documentoIdentidad" value={documentoIdentidad} onChange={(e) => setDocumentoIdentidad(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
        </div>

        <div>
          <label htmlFor="telefono" className="text-sm font-medium text-gray-700">Teléfono</label>
          <input id="telefono" value={telefono} onChange={(e) => setTelefono(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" required />
        </div>

        <div>
          <label htmlFor="direccion" className="text-sm font-medium text-gray-700">Dirección</label>
          <input id="direccion" value={direccion} onChange={(e) => setDireccion(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" />
        </div>

        <div>
          <label htmlFor="notas" className="text-sm font-medium text-gray-700">Notas</label>
          <textarea id="notas" value={notas} onChange={(e) => setNotas(e.target.value)} className="w-full p-2 rounded border border-gray-300 mt-1" rows={3} />
        </div>

        {errorMessage && (
          <p className="text-center text-red-500 bg-red-100 p-2 rounded border border-red-500">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-cyan-700 hover:bg-cyan-900 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          {loading ? "Guardando..." : submitLabel}
        </button>
      </form>
    </>
  );
}