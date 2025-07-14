
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const ExamplesSection = () => {
  const examples = [
    {
      spike: "motor A girar por 1 segundo",
      python: 'motor_a.run_for_seconds(1)',
      category: "Motor",
      color: "bg-blue-600"
    },
    {
      spike: "definir potência do motor A para 75%",
      python: "motor_a.set_power(75)",
      category: "Motor",
      color: "bg-blue-600"
    },
    {
      spike: "esperar até sensor de distância < 10 cm",
      python: "wait_until(distance_sensor.get_distance_cm() < 10)",
      category: "Sensor",
      color: "bg-green-600"
    },
    {
      spike: "se sensor de cor detectar azul então",
      python: "if color_sensor.get_color() == 'blue':",
      category: "Condição",
      color: "bg-purple-600"
    },
    {
      spike: "repetir 5 vezes",
      python: "for i in range(5):",
      category: "Loop",
      color: "bg-yellow-600"
    },
    {
      spike: "tocar som 'beep' por 0.5 segundos",
      python: "hub.speaker.beep(frequency=1000, duration=0.5)",
      category: "Som",
      color: "bg-red-600"
    },
    {
      spike: "acender LED na cor verde",
      python: "hub.light_matrix.set_pixel(2, 2, 100)",
      category: "LED",
      color: "bg-orange-600"
    },
    {
      spike: "ler valor do sensor de força",
      python: "force_value = force_sensor.get_force_newton()",
      category: "Sensor",
      color: "bg-green-600"
    }
  ];

  return (
    <section className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Exemplos de Conversão
        </h2>
        <p className="text-gray-600">
          Veja como diferentes blocos do LEGO Spike Prime são convertidos para Python
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {examples.map((example, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Bloco Spike</CardTitle>
                <Badge className={`${example.color} text-white`}>
                  {example.category}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Bloco Spike simulado */}
              <div className={`${example.color} text-white p-3 rounded-lg shadow-md`}>
                <p className="font-medium text-sm">{example.spike}</p>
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
        <div className="inline-flex items-center space-x-2 p-4 bg-gradient-to-r from-blue-50 to-yellow-50 rounded-lg border border-blue-200">
          <span className="text-2xl">🤖</span>
          <p className="text-gray-700">
            <strong>Em breve:</strong> Suporte para mais sensores, motores múltiplos, giroscópio e comunicação entre hubs!
          </p>
        </div>
      </div>
    </section>
  );
};
