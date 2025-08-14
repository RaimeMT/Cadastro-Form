'use client';

import FormularioCadastro from "./components/FormularioCadastro";


export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Cadastro de Usuário
          </h1>
          <p className="text-gray-600">
            Preencha os dados abaixo para criar sua conta
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-xl p-8">
          <FormularioCadastro />
        </div>
      </div>
    </main>
  );
}