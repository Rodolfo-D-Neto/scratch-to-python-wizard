
import { Code, Sparkles } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center space-x-3">
          <div className="bg-gradient-to-r from-scratch-blue to-scratch-purple p-2 rounded-xl">
            <Code className="h-8 w-8 text-white" />
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-scratch-blue to-scratch-purple bg-clip-text text-transparent">
              Scratch para Python
            </h1>
            <p className="text-gray-600 text-sm flex items-center justify-center space-x-1">
              <Sparkles className="h-4 w-4" />
              <span>Converter blocos visuais em código Python</span>
              <Sparkles className="h-4 w-4" />
            </p>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-gray-700 max-w-2xl mx-auto">
            Faça upload de uma imagem com blocos do Scratch e receba o código Python equivalente. 
            Perfeito para professores e alunos que estão fazendo a transição da programação visual para textual.
          </p>
        </div>
      </div>
    </header>
  );
};
