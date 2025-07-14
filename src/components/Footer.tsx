
import { Heart, Github, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <span>Feito com</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>para educadores e estudantes</span>
          </div>
          
          <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-scratch-blue transition-colors flex items-center space-x-1">
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a href="#" className="hover:text-scratch-blue transition-colors flex items-center space-x-1">
              <Mail className="h-4 w-4" />
              <span>Contato</span>
            </a>
          </div>
          
          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              © 2024 Scratch para Python Converter. Projeto educativo para facilitar a transição da programação visual para textual.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
