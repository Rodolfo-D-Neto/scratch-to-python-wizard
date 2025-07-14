
import { useState } from 'react';
import { Copy, Download, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface CodeEditorProps {
  code: string;
}

export const CodeEditor = ({ code }: CodeEditorProps) => {
  const [codeValue, setCodeValue] = useState(code);
  const { toast } = useToast();

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(codeValue);
      toast({
        title: "Código copiado!",
        description: "O código foi copiado para a área de transferência",
      });
    } catch (err) {
      toast({
        title: "Erro ao copiar",
        description: "Não foi possível copiar o código",
        variant: "destructive"
      });
    }
  };

  const downloadCode = () => {
    const blob = new Blob([codeValue], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scratch_convertido.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Download iniciado!",
      description: "O arquivo Python foi baixado",
    });
  };

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Código Python Gerado
        </h2>
        <p className="text-gray-600">
          Aqui está o código convertido dos blocos Scratch
        </p>
      </div>

      <Card className="max-w-4xl mx-auto">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-scratch-green to-scratch-teal p-2 rounded-lg">
              <Play className="h-5 w-5 text-white" />
            </div>
            <span>scratch_convertido.py</span>
          </CardTitle>
          
          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={copyToClipboard}
              className="flex items-center space-x-1"
            >
              <Copy className="h-4 w-4" />
              <span>Copiar</span>
            </Button>
            
            <Button 
              size="sm"
              onClick={downloadCode}
              className="flex items-center space-x-1 bg-gradient-to-r from-scratch-blue to-scratch-purple hover:from-scratch-blue/90 hover:to-scratch-purple/90"
            >
              <Download className="h-4 w-4" />
              <span>Baixar</span>
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="relative">
            <textarea
              value={codeValue}
              onChange={(e) => setCodeValue(e.target.value)}
              className="w-full h-96 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-lg border-0 resize-none focus:ring-2 focus:ring-scratch-blue focus:outline-none"
              spellCheck={false}
            />
            
            {/* Linha de números simulada */}
            <div className="absolute left-0 top-0 p-4 pointer-events-none text-gray-600 font-mono text-sm leading-5">
              {Array.from({ length: codeValue.split('\n').length }, (_, i) => (
                <div key={i} className="text-right w-6">
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border-l-4 border-scratch-blue">
            <p className="text-sm text-blue-800">
              <strong>💡 Dica:</strong> Você pode editar o código diretamente no editor acima. 
              Use o botão "Copiar" para colar em seu IDE favorito ou "Baixar" para salvar como arquivo .py
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
