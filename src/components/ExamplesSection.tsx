
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const ExamplesSection = () => {
  const examples = [
    {
      scratch: "diga 'Olá mundo!'",
      python: 'print("Olá mundo!")',
      category: "Saída",
      color: "bg-scratch-blue"
    },
    {
      scratch: "espere 2 segundos",
      python: "time.sleep(2)",
      category: "Tempo",
      color: "bg-scratch-orange"
    },
    {
      scratch: "repita 10 vezes",
      python: "for i in range(10):",
      category: "Loop",
      color: "bg-scratch-yellow"
    },
    {
      scratch: "se touching mouse então",
      python: "if mouse_touching():",
      category: "Condição",
      color: "bg-scratch-green"
    },
    {
      scratch: "mude x por 10",
      python: "x += 10",
      category: "Variável",
      color: "bg-scratch-red"
    },
    {
      scratch: "pergunte 'Qual seu nome?' e espere",
      python: 'nome = input("Qual seu nome?")',
      category: "Entrada",
      color: "bg-scratch-purple"
    }
  ];

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Exemplos de Conversão
        </h2>
        <p className="text-gray-600">
          Veja como diferentes blocos do Scratch são convertidos para Python
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {examples.map((example, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Bloco Scratch</CardTitle>
                <Badge className={`${example.color} text-white`}>
                  {example.category}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Bloco Scratch simulado */}
              <div className={`${example.color} text-white p-3 rounded-lg shadow-md`}>
                <p className="font-medium text-sm">{example.scratch}</p>
              </div>
              
              {/* Seta de conversão */}
              <div className="text-center">
                <div className="inline-flex items-center space-x-2 text-gray-500">
                  <div className="h-px bg-gray-300 w-8"></div>
                  <span className="text-sm font-medium">converte para</span>
                  <div className="h-px bg-gray-300 w-8"></div>
                </div>
              </div>
              
              {/* Código Python */}
              <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-sm">
                <code>{example.python}</code>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center">
        <div className="inline-flex items-center space-x-2 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
          <span className="text-2xl">🚀</span>
          <p className="text-gray-700">
            <strong>Em breve:</strong> Suporte para mais blocos, estruturas condicionais complexas e funções personalizadas!
          </p>
        </div>
      </div>
    </section>
  );
};
