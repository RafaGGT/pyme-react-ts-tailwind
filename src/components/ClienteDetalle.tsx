import type { DetallesClienteDTO } from "../types/cliente";

interface ClienteDetalleProps {
  cliente: DetallesClienteDTO;
}

export default function ClienteDetalle({ cliente }: ClienteDetalleProps) {
  return (
    <div className="bg-white rounded-lg shadow border border-gray-100 p-6 mt-4 mx-auto max-w-xl text-center">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-xl font-bold text-gray-800">
          {cliente.nombreParaMostrar}
        </h1>
        <span className="text-xs font-semibold uppercase text-cyan-700 bg-cyan-100 px-2 py-1 rounded">
          {cliente.tipo}
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-gray-500">Documento</dt>
          <dd className="font-medium text-gray-800">{cliente.documentoIdentidad}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Email</dt>
          <dd className="font-medium text-gray-800">{cliente.email}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Teléfono</dt>
          <dd className="font-medium text-gray-800">{cliente.telefono}</dd>
        </div>
        <div>
          <dt className="text-gray-500">Dirección</dt>
          <dd className="font-medium text-gray-800">{cliente.direccion || "—"}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-gray-500">Notas</dt>
          <dd className="font-medium text-gray-800">{cliente.notas || "—"}</dd>
        </div>
      </dl>
    </div>
  );
}