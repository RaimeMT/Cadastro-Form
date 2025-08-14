'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { IMaskInput } from 'react-imask';
import * as yup from 'yup';

// Schema de validação com Yup
const schema = yup.object({
  nome: yup
    .string()
    .required('Nome é obrigatório')
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .matches(/^[A-Za-záàâãéèêíïóôõöúçñÁÀÂÃÉÈÊÍÏÓÔÕÖÚÇÑ\s]+$/, 'Nome deve conter apenas letras'),
  
  email: yup
    .string()
    .required('E-mail é obrigatório')
    .email('E-mail deve ter um formato válido'),
  
  telefone: yup
    .string()
    .required('Telefone é obrigatório')
    .matches(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Telefone deve estar no formato (XX) XXXXX-XXXX'),
  
  senha: yup
    .string()
    .required('Senha é obrigatória')
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
    .matches(/(?=.*[a-z])/, 'Senha deve conter pelo menos uma letra minúscula')
    .matches(/(?=.*[A-Z])/, 'Senha deve conter pelo menos uma letra maiúscula')
    .matches(/(?=.*\d)/, 'Senha deve conter pelo menos um número'),
  
  confirmarSenha: yup
    .string()
    .required('Confirmação de senha é obrigatória')
    .oneOf([yup.ref('senha')], 'As senhas devem coincidir')
});

interface FormData {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
  confirmarSenha: string;
}

export default function FormularioCadastro() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [userData, setUserData] = useState<FormData | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<FormData>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: FormData) => {
    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Salvar dados (exceto senhas para exibição)
      setUserData({
        ...data,
        senha: '******',
        confirmarSenha: '******'
      });
      
      setShowSuccess(true);
      reset(); // Limpar formulário
      
      // Ocultar mensagem após 5 segundos
      setTimeout(() => {
        setShowSuccess(false);
        setUserData(null);
      }, 5000);
      
    } catch (error) {
      console.error('Erro ao cadastrar:', error);
    }
  };

  if (showSuccess && userData) {
    return (
      <div className="text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-green-600 mb-2">
            Cadastro Realizado com Sucesso! ✅
          </h2>
          <p className="text-gray-600 mb-6">
            Seus dados foram salvos com segurança.
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 text-left">
          <h3 className="font-semibold text-gray-800 mb-3">Dados Cadastrados:</h3>
          <div className="space-y-2 text-sm">
            <p><strong>Nome:</strong> {userData.nome}</p>
            <p><strong>E-mail:</strong> {userData.email}</p>
            <p><strong>Telefone:</strong> {userData.telefone}</p>
            <p><strong>Senha:</strong> {userData.senha}</p>
          </div>
        </div>

        <button
          onClick={() => {
            setShowSuccess(false);
            setUserData(null);
          }}
          className="mt-6 w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-200"
        >
          Fazer Novo Cadastro
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Campo Nome */}
      <div>
        <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
          Nome Completo
        </label>
        <input
          {...register('nome')}
          type="text"
          id="nome"
          className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.nome ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Digite seu nome completo"
        />
        {errors.nome && (
          <p className="mt-1 text-sm text-red-600">{errors.nome.message}</p>
        )}
      </div>

      {/* Campo E-mail */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          E-mail
        </label>
        <input
          {...register('email')}
          type="email"
          id="email"
          className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="seu.email@exemplo.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      {/* Campo Telefone com Máscara */}
      <div>
        <label htmlFor="telefone" className="block text-sm font-medium text-gray-700 mb-2">
          Telefone
        </label>
        <Controller
          name="telefone"
          control={control}
          render={({ field }) => (
            <IMaskInput
              {...field}
              mask="(00) 00000-0000"
              className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.telefone ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="(XX) XXXXX-XXXX"
              onAccept={(value) => field.onChange(value)}
            />
          )}
        />
        {errors.telefone && (
          <p className="mt-1 text-sm text-red-600">{errors.telefone.message}</p>
        )}
      </div>

      {/* Campo Senha */}
      <div>
        <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-2">
          Senha
        </label>
        <input
          {...register('senha')}
          type="password"
          id="senha"
          className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.senha ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Digite sua senha"
        />
        {errors.senha && (
          <p className="mt-1 text-sm text-red-600">{errors.senha.message}</p>
        )}
        <p className="mt-1 text-xs text-gray-500">
          Mínimo 6 caracteres, incluindo maiúscula, minúscula e número
        </p>
      </div>

      {/* Campo Confirmar Senha */}
      <div>
        <label htmlFor="confirmarSenha" className="block text-sm font-medium text-gray-700 mb-2">
          Confirmar Senha
        </label>
        <input
          {...register('confirmarSenha')}
          type="password"
          id="confirmarSenha"
          className={`w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.confirmarSenha ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Confirme sua senha"
        />
        {errors.confirmarSenha && (
          <p className="mt-1 text-sm text-red-600">{errors.confirmarSenha.message}</p>
        )}
      </div>

      {/* Botão Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-3 px-4 rounded-lg text-white font-medium transition duration-200 ${
          isSubmitting
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
        }`}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Cadastrando...
          </span>
        ) : (
          'Criar Conta'
        )}
      </button>
    </form>
  );
}